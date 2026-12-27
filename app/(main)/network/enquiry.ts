"use server";

import { randomInt, randomUUID, createHmac } from "node:crypto";
import { networkDb } from "@/lib/network/store";
import { sendNetworkMail } from "@/lib/lead-email";
import { verifyRecaptchaToken } from "@/lib/recaptcha";
import { validateWorkEmail } from "@/lib/form-validation";
import { isDisposableEmail } from "@/lib/leads";
import { editorialMode } from "@/lib/editorial/config";

function digest(email: string, code: string) {
  return createHmac("sha256", process.env.NETWORK_CODE_SECRET!).update(email+"|"+code).digest("hex");
}

export async function enquire(form: FormData) {
  const read = (key:string) => String(form.get(key)||"").trim();
  const email = read("email").toLowerCase();
  if (!/^[a-z0-9._%+'-]+@[a-z0-9.-]+$/.test(email) || email.length>254 || validateWorkEmail(email) || isDisposableEmail(email)) {
    return "Please enter a valid work email.";
  }
  if (editorialMode() !== "live" || !process.env.NETWORK_CODE_SECRET) return "Email verification is offline. Use Staffing Enquiry to reach us.";
  const conn = networkDb();
  if (read("action")==="code") {
    const check = await verifyRecaptchaToken(read("captcha"),"network_code");
    if (!check.ok) return "Security check failed. Refresh the page and try again.";
    const now = Date.now();
    conn.prepare("DELETE FROM network_codes WHERE sent<?").run(now-600000);
    if (Number(conn.prepare("SELECT count(*) n FROM network_codes WHERE sent>?").get(now-60000)?.n)>=30) return "Please retry in a minute.";
    const code = String(randomInt(100000,1000000));
    const hash = digest(email,code);
    const changed = conn.prepare(`INSERT INTO network_codes VALUES(?,?,?,0)
      ON CONFLICT(email) DO UPDATE SET sent=excluded.sent,digest=excluded.digest,attempts=0 WHERE sent<?`)
      .run(email,hash,now,now-60000);
    if (!changed.changes) return "Please wait one minute before requesting another code.";
    try {
      await sendNetworkMail("Confirm your FyerX enquiry","Enter "+code+" to send your shortlist to FyerX. This code expires in 10 minutes. If you didn’t request this, ignore this email.",email);
      return "sent";
    } catch {
      conn.prepare("DELETE FROM network_codes WHERE email=? AND digest=?").run(email,hash);
      return "Could not send the code. Please try again.";
    }
  }
  const ids = [...new Set(read("ids").split(","))];
  const brief = read("brief");
  if (ids.length>10 || !brief || brief.length>1500) return "Choose up to ten people and add a short hiring brief.";
  const code = read("code");
  const now = Date.now();
  const attempt = conn.prepare("UPDATE network_codes SET attempts=attempts+1 WHERE email=? AND attempts<5 AND sent>? RETURNING digest")
    .get(email,now-600000);
  if (!attempt || attempt.digest!==digest(email,code)) return "Invalid or expired code. Check your email or request a new code.";
  const requestId = randomUUID();
  conn.exec("BEGIN IMMEDIATE");
  try {
    const active = conn.prepare("SELECT id FROM network_profiles WHERE id=? AND live=1 AND expires>=date('now') AND consent<>''");
    if (ids.some(id=>!active.get(id))) {
      conn.exec("ROLLBACK");
      return "A selected profile is unavailable. Refresh your shortlist and remove it.";
    }
    const used = conn.prepare("DELETE FROM network_codes WHERE email=? AND digest=?").run(email,attempt.digest);
    if (!used.changes) throw new Error("Code already used");
    conn.prepare("INSERT INTO network_requests VALUES(?,?,?,?,?)").run(requestId,email,ids.join(","),brief,new Date().toISOString());
    conn.exec("COMMIT");
  } catch {
    conn.exec("ROLLBACK");
    return "Please request a new code and retry.";
  }
  try {
    await sendNetworkMail("Verified hiring enquiry · "+requestId,[email,brief,...ids,"https://fyerx.com/editorial/network"].join("\n"));
  } catch {
    console.error("Network enquiry saved, notification failed",requestId);
  }
  return "received";
}