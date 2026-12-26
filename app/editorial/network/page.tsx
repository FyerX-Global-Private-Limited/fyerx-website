import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { networkUser, staffList, profileRecord, networkDb } from "@/lib/network/store";
import ZohoPicker from "./ZohoPicker";
import ProfileForm from "./ProfileForm";
import styles from "./workspace.module.css";

const messages: Record<string,string> = {
  saved:"Draft saved.", published:"Profile published.", removed:"Profile removed.",
  invalid:"Check first name, initial, experience and public fields. Omit contact details.",
  photo:"Check file size, format and portrait consent.", approval:"Publication requires a project highlight, consent reference, current expiry date and owner confirmation.",
  conflict:"The record changed. Reload it before editing.", imported:"Selected records processed as private drafts. Existing Zoho IDs skipped.",
  ids:"Enter up to ten numeric Zoho record IDs.", zoho:"Import failed. Check the record IDs and Zoho connection. No records imported."
};

export default async function Workspace({searchParams}:{searchParams:Promise<{edit?:string;status?:string}>}) {
  const user = await networkUser();
  if (!user) redirect("/editorial");
  const owner = user.role === "owner";
  const {edit,status} = await searchParams;
  const record = edit && edit !== "new" ? profileRecord(edit) : undefined;
  if (edit && edit !== "new" && (!record || (record.live && !owner))) notFound();
  const profiles = staffList();
  const requests = networkDb().prepare("SELECT email,brief,shortlist,created FROM network_requests ORDER BY created DESC LIMIT 100").all();
  const connected = ["DOMAIN","CLIENT_ID","CLIENT_SECRET","REFRESH_TOKEN"].every(key=>process.env["ZOHO_RECRUIT_"+key]);
  return <div className={styles.area}>
    <header className="flex flex-wrap justify-between items-center gap-3">
      <h1 className="text-3xl font-semibold">Talent network</h1>
      <Link prefetch={false} href="/network">View directory ↗</Link>
      <Link prefetch={false} href={edit?"/editorial/network":"?edit=new"}>{edit?"All profiles":"+ Add profile"}</Link>
    </header>
    {status && Object.hasOwn(messages,status) && <p role="status">{messages[status]}</p>}
    {edit ? <section>
      <h2>{record ? "Review profile" : "New profile"}</h2>
      {record && <p>Last saved by {record.editor} · {record.zoho ? "Zoho "+record.zoho : "Manual entry"} · {record.id}</p>}
      <ProfileForm key={edit} record={record} owner={owner}/>
    </section> : <>
      <section><details><summary>Import selected candidates from Zoho Recruit</summary>
        {connected ? <ZohoPicker/>
          : <p>Connect Zoho Recruit with read access to Candidates to enable imports.</p>}
      </details></section>
      <section><h2>Profiles · {profiles.length}</h2>
        {!profiles.length && <p>Add your first profile to start reviewing candidates.</p>}
        {profiles.map(p=><div key={p.id} className="flex justify-between gap-3 flex-wrap border-b border-slate-200 py-4">
          <strong>{p.name} · {p.role || "Assign specialty"}</strong>
          <span>{!p.live ? "Draft" : p.expires < new Date().toISOString().slice(0,10) ? "Expired" : "Published until "+p.expires}</span>
          {(owner || !p.live) && <Link prefetch={false} href={"?edit="+p.id}>Review</Link>}
        </div>)}
      </section>
      <section><h2>Employer enquiries · latest 100</h2>
        {!requests.length && <p>Verified enquiries will appear here.</p>}
        {requests.map(row=><article key={String(row.created)} className="py-3">
          <strong>{String(row.email)}</strong> · {String(row.created)}
          <p>{String(row.brief)}</p>
          {String(row.shortlist).split(",").map(id=><span key={id}>{profiles.find(p=>p.id===id)?.name || "Removed"} · {id}<br/></span>)}
        </article>)}
      </section>
    </>}
  </div>;
}