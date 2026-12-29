"use client";
import { useState } from "react";
import { ArrowUpRight, Undo2 } from "lucide-react";
import s from "@/components/sections/division/Experience.module.css";

const number=(n:number)=>n.toLocaleString("en-IN");
export function Routing({cloud=false}:{cloud?:boolean}){
  const [volume,setVolume]=useState(1000);
  const [share,setShare]=useState(cloud?10:15);
  const [minutes,setMinutes]=useState(6);
  const right=volume*share/100;
  const totalMinutes=right*minutes;
  const hours=Math.floor(totalMinutes/60);
  const rest=totalMinutes%60;
  return <section className={s.section} id={cloud?"cutover":"invoice"} data-mode={cloud?"cloud":"finance"}>
    <div className={s.wrap+" "+s.split}>
      <div>
        <small>{cloud?"Cloud migration":"Accounts payable"}</small>
        <h2>{cloud?"Move checkout in stages":"How much time will invoice checks take?"}</h2>
        <p>{cloud?"Send a small share of orders to the cloud first. If payment errors rise, switch new orders back while existing payments finish.":"We match invoices against purchase orders and goods receipts. Adjust the figures to see how much time your finance team needs for exceptions."}</p>
        <label>{cloud?"Orders per hour":"Monthly invoices"}<b>{number(volume)}</b>
          <input type="range" min={500} max={10000} step={500} value={volume} onChange={e=>setVolume(+e.target.value)}/>
        </label>
        <label>{cloud?"Traffic on cloud":"Share needing review"}<b>{share}%</b>
          <input type="range" min={0} max={100} value={share} onChange={e=>setShare(+e.target.value)}/>
        </label>
        {cloud?<div className={s.switches}>
          <button disabled={share===0} onClick={()=>setShare(0)}><Undo2/> Roll back</button>
          <button onClick={()=>setShare(10)}>Pilot 10%</button>
          <button onClick={()=>setShare(100)}>Cut over</button>
        </div>:<label>Minutes per review<b>{minutes}</b>
          <input type="range" min={1} max={30} value={minutes} onChange={e=>setMinutes(+e.target.value)}/>
        </label>}
        <a href={cloud?"/technology/case-studies/cloud-migration-with-release-discipline":"/technology/services/data-ai/ai-enablement"}>
          {cloud?"Read the migration blueprint":"AI engineering services"} <ArrowUpRight/>
        </a>
      </div>
      {cloud ? <div className={s.release} aria-live="polite">
        <small>Projected orders per hour</small>
        <h3>{share===100?"Cloud cutover":share===0?"Original checkout":"Split traffic"}</h3>
        {["Original checkout","Cloud checkout"].map((name,i)=>{
          const percent=i?share:100-share;
          return <div key={name} className={s.lane}>
            {name} <b>{percent}%</b>
            <strong>{number(i?right:volume-right)}</strong>
            <div><span style={{width:percent+"%"}}/></div>
          </div>;
        })}
        <div key={share===0?"rollback":share===100?"cutover":"split"} className={s.note}>
          {share===0?"All new orders go to the original checkout. Check payment failures before restarting the pilot.":share===100?"All new orders go to the cloud. Reconcile outstanding payments before retiring the original checkout.":"Compare authorisation rates and payment times across both checkouts before increasing traffic."}
        </div>
      </div> : <div className={s.ledger} aria-live="polite">
        <small>Monthly finance workload</small>
        <div className={s.dial}>
          <svg aria-hidden="true" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="91" stroke="#faaf70"/>
            <circle cx="100" cy="100" r="91" pathLength="100" stroke="#5140b9" strokeDasharray="100" strokeDashoffset={share}/>
          </svg>
          <div><strong>{100-share}%</strong>matched</div>
        </div>
        <div className={s.row}>Matched automatically <b>{number(volume-right)}</b></div>
        <div className={s.row}>Needs review <b>{number(right)}</b></div>
        <div className={s.total}>
          {number(right)} × {minutes} min
          <strong>{hours}h {rest>0?rest+"m":""}</strong>
        </div>
      </div>}
    </div>
  </section>;
}
