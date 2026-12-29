"use client";

import {useEffect, useState} from "react";
import {Globe2, ArrowRightLeft} from "lucide-react";
import h from "./HiringHero.module.css";

const markets = [
  ["New York","America/New_York"], ["London","Europe/London"],
  ["Sydney","Australia/Sydney"], ["Toronto","America/Toronto"],
  ["Dubai","Asia/Dubai"], ["Singapore","Asia/Singapore"],
  ["Berlin","Europe/Berlin"], ["Amsterdam","Europe/Amsterdam"]
];

function clock(instant:Date,timeZone:string) {
  return new Intl.DateTimeFormat("en-GB",{timeZone,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(instant);
}

export function Overlap({zone="America/New_York"}:{zone?:string}) {
  const [market,select] = useState(zone);
  const [now,setNow] = useState<number>();
  const [offset,shift] = useState(0);
  useEffect(()=>{
    const update = ()=>setNow(Date.now());
    update();
    const timer = setInterval(update,30000);
    return ()=>clearInterval(timer);
  },[]);
  const instant = now ? new Date(now + offset * 60000) : null;
  const remote = instant ? clock(instant,market) : "—";
  const india = instant ? clock(instant,"Asia/Kolkata") : "—";
  return <div className={h.clock}>
    <div><Globe2 size={18}/> Team hours
      <button type="button" onClick={()=>shift(0)} disabled={offset===0}>{offset===0?"Now":"Reset to now"}</button>
    </div>
    <div className={h.towns}>
      <div>
        <select value={market} aria-label="Team city" onChange={event=>select(event.target.value)}>
          {markets.map(([city,id])=><option value={id} key={id}>{city}</option>)}
        </select>
        <strong>{remote}</strong>
      </div>
      <ArrowRightLeft size={21}/>
      <div>India<strong>{india}</strong></div>
    </div>
    <input type="range" min={-720} max={720} step={30} value={offset}
      aria-label="Compare working hours" aria-valuetext={remote+" local, "+india+" in India"}
      onChange={event=>shift(Number(event.target.value))}/>
    <small>−12 h <span>{offset ? (offset>0?"+":"") + offset/60+" h from now" : "Slide to compare times"}</span> +12 h</small>
  </div>;
}
