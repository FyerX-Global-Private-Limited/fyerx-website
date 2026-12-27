"use server";

import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { redirect } from "next/navigation";
import { networkDb, networkUser } from "@/lib/network/store";
import { findRole } from "@/lib/network/roles";

const home = "/editorial/network";
function fail(message: string): never {
  throw new Error(message);
}

export async function saveProfile(form: FormData) {
  const user = await networkUser();
  if (!user) redirect("/editorial");
  const value = (key: string) => String(form.get(key) || "").trim();
  const id = value("id");
  const version = Number(value("version"));
  const action = value("action");
  const owner = user.role === "owner";
  const conn = networkDb();
  if (action === "withdraw" && owner) {
    const result = conn.prepare("DELETE FROM network_profiles WHERE id=? AND version=?").run(id,version);
    redirect(home + (result.changes ? "?status=removed" : "?status=conflict"));
  }
  if (!owner && action !== "draft") fail("Owner approval required");
  const live = action === "publish" ? 1 : 0;
  const consent = value("consent");
  const expires = value("expires");
  const name = value("name");
  const role = value("role");
  const years = Number(value("years"));
  const city = value("city");
  const availability = value("availability");
  const project = value("project");
  const skills = value("skills");
  const combined = [city,project,skills].join(" ");
  if (!/^[\p{L}\p{M}'-]+ [\p{L}]\.?$/u.test(name) || name.length > 55 ||
      !findRole(role) || !value("years") || !Number.isFinite(years) || years < 0 || years > 65 ||
      !city || city.length > 60 || !skills || skills.length > 240 || project.length > 550 ||
      !["Immediate","Within 30 days","31–60 days","Over 60 days","Ask FyerX"].includes(availability) ||
      /@|https?:|www\.|(?:\d[ .()+-]*){8}/i.test(combined)) redirect(home+"?status=invalid");
  if (live && (!project || !consent || !form.has("approval") ||
      !/^\d{4}-\d\d-\d\d$/.test(expires) || expires < new Date().toISOString().slice(0,10))) {
    redirect(home+"?status=approval");
  }
  const file = form.get("photo");
  let photo: Buffer | null = null;
  if (file instanceof File && file.size) {
    if (file.size > 800000 || !form.has("photoConsent")) redirect(home+"?status=photo");
    try {
      const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 16000000 });
      const meta = await image.metadata();
      if (!["jpeg","png","webp"].includes(meta.format)) fail("Unsupported photo");
      photo = await image.rotate().resize(384,384).webp({quality:84}).toBuffer();
    } catch {
      redirect(home+"?status=photo");
    }
  }
  const args = [name,role,years,city,availability,skills,project,consent,expires,user.username,
    live,owner && form.has("featured") ? 1 : 0,new Date().toISOString()];
  if (id) {
    const update = conn.prepare(`UPDATE network_profiles SET name=?,role=?,years=?,city=?,availability=?,
      skills=?,project=?,consent=?,expires=?,editor=?,live=?,featured=?,updated=?,version=version+1,
      photo=CASE WHEN ? THEN NULL ELSE coalesce(?,photo) END WHERE id=? AND version=? AND (live=0 OR ?=1)`)
      .run(...args,form.has("removePhoto") ? 1 : 0,photo,id,version,Number(owner));
    if (!update.changes) redirect(home+"?status=conflict");
  } else {
    const result = conn.prepare(`INSERT INTO network_profiles
      (name,role,years,city,availability,skills,project,consent,expires,editor,live,featured,updated,id,photo,version)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)`).run(...args,randomUUID(),photo);
    if (!result.changes) redirect(home+"?status=conflict");
  }
  redirect(home+"?status="+(live ? "published" : "saved"));
}

let cached: { token: string; until: number } | undefined;
async function zohoToken(domain: string) {
  if (cached && cached.until > Date.now()) return cached.token;
  const body = new URLSearchParams({
    grant_type: "refresh_token", refresh_token: process.env.ZOHO_RECRUIT_REFRESH_TOKEN || "",
    client_id: process.env.ZOHO_RECRUIT_CLIENT_ID || "", client_secret: process.env.ZOHO_RECRUIT_CLIENT_SECRET || ""
  });
  const response = await fetch("https://accounts.zoho."+domain+"/oauth/v2/token",
    {method:"POST",body,cache:"no-store",signal:AbortSignal.timeout(10000)});
  const result = await response.json();
  if (!response.ok || !result.access_token) fail("Zoho authorisation failed");
  cached = { token: result.access_token, until: Date.now()+3000000 };
  return cached.token;
}

export async function zohoPage(page:number) {
  const user = await networkUser();
  if (!user) redirect("/editorial");
  const domain = process.env.ZOHO_RECRUIT_DOMAIN;
  if (!domain || !["in","com","eu","com.au"].includes(domain) ||
      !Number.isSafeInteger(page) || page < 1 || page > 1000) return null;
  try {
    const token = await zohoToken(domain);
    const url = "https://recruit.zoho."+domain+"/recruit/v2/Candidates?fields=First_Name,Last_Name,Current_Job_Title,City&per_page=20&page="+page;
    const response = await fetch(url,{cache:"no-store",headers:{Authorization:"Zoho-oauthtoken "+token},
      signal:AbortSignal.timeout(10000)});
    if (response.status===204) return {rows:[], more:false};
    if (!response.ok) return null;
    const result = await response.json();
    const rows = (result.data as Record<string,string>[]).map(row=>({
      id:row.id, label:[row.First_Name,row.Last_Name,row.Current_Job_Title,row.City].filter(Boolean).join(" · ")
    }));
    return {rows,more:Boolean(result.info?.more_records)};
  } catch {
    return null;
  }
}

export async function importSelected(form: FormData) {
  const user = await networkUser();
  if (!user) redirect("/editorial");
  const ids = [...new Set(String(form.get("ids")).trim().split(/[,\s]+/))];
  if (!ids.length || ids.length > 10 || ids.some(id => !/^\d{8,25}$/.test(id))) redirect(home+"?status=ids");
  const domain = process.env.ZOHO_RECRUIT_DOMAIN;
  if (!domain || !["in","com","eu","com.au"].includes(domain)) redirect(home+"?status=zoho");
  try {
    const token = await zohoToken(domain);
    const records = await Promise.all(ids.map(async id => {
      const url = "https://recruit.zoho."+domain+"/recruit/v2/Candidates/"+id+
        "?fields=First_Name,Last_Name,City,Experience_in_Years,Skill_Set";
      const response = await fetch(url,{cache:"no-store",headers:{Authorization:"Zoho-oauthtoken "+token},
        signal:AbortSignal.timeout(10000)});
      const row = (await response.json()).data?.[0];
      if (!response.ok || row?.id !== id) fail("Candidate unavailable");
      return row;
    }));
    const conn = networkDb();
    const insert = conn.prepare(`INSERT INTO network_profiles
      (id,zoho,name,role,years,city,availability,skills,project,consent,expires,editor,live,featured,version,updated)
      VALUES(?,?,?,'',?,?,'Ask FyerX',?,'','','',?,0,0,1,?) ON CONFLICT(zoho) DO NOTHING`);
    conn.exec("BEGIN IMMEDIATE");
    try {
      for (const row of records) {
        const name = [String(row.First_Name || "").split(" ")[0],row.Last_Name?.[0]].join(" ");
        insert.run(randomUUID(),row.id,name,Number.parseFloat(row.Experience_in_Years)||0,
          String(row.City || ""),String(row.Skill_Set || "").slice(0,240),user.username,new Date().toISOString());
      }
      conn.exec("COMMIT");
    } catch (error) {
      conn.exec("ROLLBACK");
      throw error;
    }
  } catch {
    redirect(home+"?status=zoho");
  }
  redirect(home+"?status=imported");
}