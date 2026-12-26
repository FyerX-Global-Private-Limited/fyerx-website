"use client";

import { useState } from "react";
import { importSelected, zohoPage } from "./actions";

export default function ZohoPicker() {
  const [page,setPage] = useState(0);
  const [busy,setBusy] = useState(false);
  const [records,setRecords] = useState<Awaited<ReturnType<typeof zohoPage>>>();
  const [ids,setIds] = useState("");
  const selected = ids.trim().split(/[,\s]+/).filter(Boolean);

  async function browse(next:number) {
    setBusy(true);
    try {
      const result = await zohoPage(next);
      setRecords(result);
      if (result) setPage(next);
    } catch {
      setRecords(null);
    } finally {
      setBusy(false);
    }
  }

  return <form action={importSelected} className="grid gap-3">
    {!records && <button type="button" disabled={busy} onClick={()=>browse(1)}>Browse Zoho candidates</button>}
    {records===null && <p role="alert">Could not load candidates. Check the Zoho connection.</p>}
    {records && <>
      {records.rows.map(row=><label key={row.id}>
        <input type="checkbox" checked={selected.includes(row.id)}
          disabled={busy || (selected.length>=10 && !selected.includes(row.id))}
          onChange={event=>setIds((event.target.checked ? [...selected,row.id] : selected.filter(id=>id!==row.id)).join(", "))}/>
        {row.label}
      </label>)}
      <div className="flex items-center gap-3">
        {page>1 && <button type="button" disabled={busy} onClick={()=>browse(page-1)}>Previous</button>}
        Page {page}
        {records.more && <button type="button" disabled={busy} onClick={()=>browse(page+1)}>Next</button>}
      </div>
    </>}
    <label>Select up to 10 records or paste their numeric IDs, separated by commas
      <textarea required name="ids" value={ids} onChange={event=>setIds(event.target.value)} maxLength={300}/>
    </label>
    <button disabled={busy || !selected.length || selected.length>10}>Import as drafts ({selected.length})</button>
  </form>;
}