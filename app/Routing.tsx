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
  const routes=cloud?["Current app","Cloud app"]:["Matched","Finance review"];
  const colours=cloud?["#a68cff","#59ebca"]:["#683de5","#ce4b1f"];
  return <section className={s.section} id={cloud?"cutover":"invoice"} data-mode={cloud?"cloud":"finance"}>
    <div className={s.wrap+" "+s.split}>
      <div>
        <small>{cloud?"Cloud migration":"Accounts payable"}</small>
        <h2>{cloud?"Move checkout traffic to the cloud":"Plan the monthly review queue"}</h2>
        <p>{cloud?"Shift new orders in batches while existing payments finish on the original application. Try a rollback to see where the next orders go.":"AI extracts the invoice details. When an order, receipt and invoice disagree, finance investigates. How much time should you set aside?"}</p>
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
      <div className={s.river}>
        <small>{cloud?"Projected order flow":"Estimated review time"}</small>
        <strong>{cloud?number(volume)+" orders":number(Math.round(right*minutes/6)/10)+" hours"}</strong>
        <svg aria-hidden="true" viewBox="0 0 500 240">
          {routes.map((name,i)=>{
            const weight=(i?share:100-share)/100;
            const x=weight*125+(i?250*(1-weight):0);
            const path="M"+(125+x)+" 10 C"+(125+x)+" 125 "+(125+i*250)+" 110 "+(125+i*250)+" 230";
            return <g key={name} opacity={weight?1:0}>
              <path d={path} fill="none" stroke={colours[i]} strokeWidth={weight*175} opacity={.2}/>
              {Array.from({length:Math.ceil(weight*20)},(_,j)=>
                <path key={j} className={s.stream} d={path} fill="none" stroke={colours[i]} strokeWidth={3}
                  transform={"translate("+((j-(Math.ceil(weight*20)-1)/2)*8)+",0)"}
                  style={{animationDelay:-j*.11+"s",animationDuration:2.1-volume/8000+"s"}}/>)}
            </g>
          })}
        </svg>
        <div aria-live="polite">{routes.map((name,i)=><div key={name}>
          <b style={{color:colours[i]}}>{number(i?right:volume-right)}</b>{name} · {i?share:100-share}%
        </div>)}</div>
      </div>
    </div>
  </section>;
}
