"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import {useState} from "react";
import type {Offering} from "@/data/offshore";
import c from "./Landing.module.css";

export function TimePlanner({city,zone}:{city:string;zone:string}) {
  const [date,setDate]=useState("");
  const [time,setTime]=useState("15:00");
  const instant=date && time ? new Date(date+"T"+time+":00+05:30") : null;
  return <div className={c.panel}>
    <h2>When can we meet?</h2>
    <p>Choose a date to check the local time for a review with your India team.</p>
    <div className={c.fields}>
      <label>Meeting date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
      <label>India time (IST)<input type="time" value={time} onChange={e=>setTime(e.target.value)}/></label>
    </div>
    <output>{city} · {instant && Number.isFinite(+instant) ? new Intl.DateTimeFormat("en-GB",{timeZone:zone,weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:true}).format(instant) : "Select a date and time"}</output>
  </div>
}

export function Calculator(){
  const [currency,setCurrency]=useState("USD");
  const [values,setValues]=useState(["","160","1","3","0"]);
  const [rate,hours,people,months,setup]=values.map(Number);
  const valid=values.every(v=>v.trim() && Number.isFinite(Number(v))) && rate>0 && hours>0 && hours<=744 && people>0 && Number.isInteger(people) && months>0 && Number.isInteger(months) && setup>=0;
  const monthly=rate*hours*people;
  const money=new Intl.NumberFormat("en",{style:"currency",currency,currencyDisplay:"code"});
  return <div className={c.panel}>
    <h2>Project cost estimate</h2>
    <div className={c.fields}>
      <label>Billing currency<select value={currency} onChange={e=>setCurrency(e.target.value)}>
        {"USD GBP EUR AED SGD CAD AUD INR".split(" ").map(code=><option key={code}>{code}</option>)}
      </select></label>
      {["Hourly rate per person","Monthly hours per person","People","Months","One-time setup cost"].map((name,index)=><label key={name}>{name}
        <input type="number" min={0} value={values[index]} onChange={e=>setValues(values.map((v,i)=>i===index?e.target.value:v))}/>
      </label>)}
    </div>
    <output>{valid?money.format(monthly*months+setup)+" total":"Enter a rate and valid project figures"}</output>
    {valid&&<p>{money.format(monthly)} per month for {hours*people} hours, plus {money.format(setup)} once.</p>}
    <p>Use one blended rate across the team. Changing currency switches the unit only. Taxes, overtime and any fees outside your quote are excluded.</p>
  </div>
}

export function Builder({choices}:{choices:Offering[]}){
  const [selection,setSelection]=useState<string[]>([]);
  const [scope,setScope]=useState("");
  const [hours,setHours]=useState("");
  const [message,setMessage]=useState("");
  const brief=["India delivery team",selection.join(", "),scope,hours].filter(Boolean).join("\n");
  async function copy(){
    try {await navigator.clipboard.writeText(brief);setMessage("Copied")}
    catch {setMessage("Select the text above to copy manually.")}
  }
  return <div className={c.panel} onChange={()=>setMessage("")}>
    <h2>Which skills do you need?</h2>
    <div className={c.pills}>{choices.map(({label})=><button key={label} aria-pressed={selection.includes(label)} onClick={()=>{
      setMessage("");
      setSelection(selection.includes(label)?selection.filter(v=>v!==label):[...selection,label])
    }}><BrandLogo label={label} size={24} gap={4} badge/>{label}</button>)}</div>
    <label>Team size and first deliverable<textarea value={scope} onChange={e=>setScope(e.target.value)} placeholder="Two developers to move our service catalogue to a new instance"/></label>
    <label>Working hours and start date<input value={hours} onChange={e=>setHours(e.target.value)} placeholder="9–11 am London time from 1 March"/></label>
    <p className={c.brief}>{brief}</p>
    <button className={c.button} disabled={!selection.length&&!scope.trim()} onClick={copy}>Copy brief</button> <span role="status">{message}</span>
    <p>Paste your brief into the staffing enquiry form so our recruiters can review it.</p>
  </div>
}
