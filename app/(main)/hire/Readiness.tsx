"use client";

import {useState} from "react";
import Link from "next/link";
import {ArrowRight, Check} from "lucide-react";
import s from "./BuyerGuide.module.css";

type Props={
  heading:string;
  checks:string[];
  lead?:string;
  href?:string;
  label?:string;
};

export function Readiness({heading,checks,lead,href="/contact?form=talent",label="Discuss your hiring plan"}:Props) {
  const [done,setDone]=useState<string[]>([]);
  const count=checks.filter(item=>done.includes(item)).length;
  return <section className={s.review}>
    <div className={s.layout}>
      <div>
        <h2>{heading}</h2>
        {lead && <p>{lead}</p>}
        <Link href={href}>{label} <ArrowRight size={20}/></Link>
      </div>
      <div role="group" aria-label="Planning checklist">
        <div className={s.status}>
          <svg viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="30" cy="30" r="25" stroke="#fff3"/>
            <circle cx="30" cy="30" r="25" pathLength="100" stroke="currentColor"
              strokeDasharray="100" strokeDashoffset={100-100*count/checks.length}/>
          </svg>
          <strong>Planning checklist</strong>
          <span aria-live="polite">{count} of {checks.length} complete</span>
        </div>
        {checks.map(item=><label key={item}>
          <input type="checkbox" checked={done.includes(item)}
            onChange={event=>{
              const checked=event.target.checked;
              setDone(old=>checked?[...old,item]:old.filter(value=>value!==item));
            }}/>
          <Check aria-hidden size={22}/>{item}
        </label>)}
      </div>
    </div>
  </section>;
}
