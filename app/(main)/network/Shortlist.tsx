"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { Bookmark, Check, X } from "lucide-react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { enquire } from "./enquiry";
import styles from "./network.module.css";

type Item = {id:string; label:string};
const storageKey = "fx-shortlist-v1";
export function Shortlist({item}:{item?:Item}) {
  const [list,setList] = useState<Item[]>([]);
  const [sent,setSent] = useState(false);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const {executeRecaptcha} = useGoogleReCaptcha();
  useEffect(()=>{
    function sync() {
      try {
        const records = JSON.parse(sessionStorage.getItem(storageKey) || "[]");
        if (Array.isArray(records)) setList(records.filter(r=>typeof r?.id==="string" && typeof r?.label==="string").slice(0,10));
      } catch { setMessage("Enable session storage to shortlist candidates."); }
    }
    sync();
    window.addEventListener(storageKey,sync);
    return ()=>window.removeEventListener(storageKey,sync);
  },[]);
  function update(next:Item[]) {
    try {
      sessionStorage.setItem(storageKey,JSON.stringify(next));
      window.dispatchEvent(new Event(storageKey));
    } catch { setMessage("Enable session storage to shortlist candidates."); }
  }
  const remove = (id:string)=>update(list.filter(entry=>entry.id!==id));
  if (item) {
    const selected = list.some(entry=>entry.id===item.id);
    return <button className={styles.save} aria-pressed={selected} disabled={!selected && list.length>=10}
      onClick={()=>selected ? remove(item.id) : update([...list,item])}>
      {selected ? <Check size={16}/> : <Bookmark size={16}/>}
      {selected ? "Shortlisted" : list.length>=10 ? "List full" : "Shortlist"}
    </button>;
  }
  const candidates = list.filter(entry=>!entry.id.startsWith("demo-"));
  const hasExamples = candidates.length < list.length;
  async function submit(form:FormData) {
    setBusy(true);
    setMessage("");
    try {
      form.set("ids",candidates.map(r=>r.id).join(","));
      if (form.get("action")==="code" && executeRecaptcha) form.set("captcha",await executeRecaptcha("network_code"));
      const result = await enquire(form);
      if (result==="sent") {
        setSent(true);
        setMessage("Check your email for a six-digit code. It expires in 10 minutes.");
      } else if (result==="received") {
        update(list.filter(entry=>entry.id.startsWith("demo-")));
        setSent(false);
        setMessage("Enquiry received. FyerX will follow up by email.");
      } else setMessage(result);
    } catch { setMessage("Could not connect. Please try again."); }
    finally { setBusy(false); }
  }
  return <>
    <button className={styles.primary} onClick={()=>{if(list.length) setMessage("");dialog.current?.showModal();}}><Bookmark size={17}/> Shortlist ({list.length})</button>
    <dialog ref={dialog} className={styles.modal}>
      <div className={styles.line}><h2>Your shortlist</h2><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
      {!list.length && !message && <p>Use Shortlist on any profile to select up to ten people in this tab.</p>}
      {list.map(entry=><div key={entry.id} className={styles.line}>{entry.label}{entry.id.startsWith("demo-") && " (example)"}
        <button aria-label={"Remove "+entry.label} disabled={busy} onClick={()=>remove(entry.id)}><X size={18}/></button></div>)}
      {hasExamples && <p>Use these examples to describe the experience you need. FyerX can find available candidates with similar skills.{candidates.length>0 && " Only available profiles will be included in your enquiry."}</p>}
      {candidates.length>0 && <form onSubmit={e=>{
        e.preventDefault();
        void submit(new FormData(e.currentTarget,(e.nativeEvent as SubmitEvent).submitter));
      }}>
        <label>Work email<input required type="email" name="email" readOnly={sent} placeholder="name@company.com"/></label>
        <label>Hiring brief<textarea name="brief" required={sent} maxLength={1500} placeholder="Role, start date, working hours and project scope"/></label>
        {sent && <label>Email code<input name="code" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}"/></label>}
        <button className={styles.primary} disabled={busy} name="action" value={sent?"send":"code"}>{busy?"Please wait…":sent?"Verify and send enquiry":"Email me a code"}</button>
        {sent && <button disabled={busy} type="button" onClick={()=>{setSent(false);setMessage("");}}>Change email or request another code</button>}
      </form>}
      <p role="status">{message}</p>
      <Link prefetch={false} href="/contact?form=talent">{hasExamples ? "Find similar talent ↗" : "Staffing Enquiry ↗"}</Link>
    </dialog>
  </>;
}