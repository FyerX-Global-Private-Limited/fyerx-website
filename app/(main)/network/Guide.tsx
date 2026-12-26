"use client";

import {Children, useState, type ReactNode} from "react";
import {ArrowUpRight, ArrowRight, Search, Braces, Building2, ChartNoAxesCombined} from "lucide-react";
import Link from "next/link";
import d from "./details.module.css";
import s from "./network.module.css";

import type {HiringRole} from "@/lib/network/roles";

export function Assessment({role,children}:{role:HiringRole;children:ReactNode}){
  const science=role.slug==="data-scientists";
  const [step,setStep]=useState(0);
  const stages=[
    ["Assignment",role.project,role.delivery],
    ["Interview",role.question,science?role.evidence:"Give the candidate time to explain their approach. Change one constraint and ask what they would do differently."],
    science?["Decision","Would you fund the next campaign?","Give the candidate a result. Of 500 customers contacted, 45 stayed. In a comparable holdout of 500, 40 stayed. Ask what the five additional renewals are worth, how certain the result is and whether it covers the cost of contact."]:
    ["Decision","Which project would you ask to see?",role.choice]
  ];
  return <section className={d.lab}>
    <div className={s.wrap}>
      <h2>How to assess {role.title}</h2>
      <div className={d.experiment}>
        <div>
          <div className={d.clients}>{stages.map(([label],i)=>
            <button key={label} aria-pressed={step===i} onClick={()=>setStep(i)}>{label}</button>)}</div>
          <div key={step} aria-live="polite" className={d.prompt}>
            <h3>{stages[step][1]}</h3><p>{stages[step][2]}</p>
          </div>
          <button onClick={()=>setStep((step+1)%3)}>{step===2?"Start again":"Next · "+stages[step+1][0]} <ArrowRight size={18}/></button>
        </div>
        {science?<figure className={d.plot}>
          <figcaption>Sample customer retention test</figcaption>
          {["Contacted","Holdout"].map((label,i)=><div key={label}>
            <b>{label}</b><span>{[45,40][i]} of 500 stayed</span>
            <div className={d.dots} key={step}>{Array.from({length:50},(_,j)=>
              <i key={j} style={{transitionDelay:j*6+"ms",animationDelay:j*6+"ms",background:j<8?"#171717":j===8&&!i?"#ff693d":"#fff"}}/>)}</div>
          </div>)}
          <small>Each dot represents five customers. Orange marks the difference between groups.</small>
        </figure>:<figure className={d.plot} key={step}>
          <figcaption>Interview notes · {role.specialty}</figcaption>
          <div className={d.prompt}>
            <b>{["Scope the work","Listen for evidence","Compare the answers"][step]}</b>
            <p>{[
              "Ask the candidate to sketch the first step, the handover and what might go wrong. Mark where they used "+role.skills.slice(0,2).join(" or ")+".",
              role.evidence,
              "Record what the candidate owned, how they tested the change and what happened after release. Use the same criteria for every interview."
            ][step]}</p>
          </div>
        </figure>}
      </div>
      <div className={d.notes}>{children}</div>
    </div>
  </section>;
}

const topics=[
  ["Brief & budget",[0,3,4,12]],["Interviews",[1,2,10,11]],["Shortlisting",[5,8,9]],["Location & handover",[6,7,13]]
] as const;

export function Questions({children}:{children:ReactNode}){
  const [topic,setTopic]=useState(0);
  const questions=Children.toArray(children);
  return <section className={d.questions}><div className={s.wrap}>
    <div><h2>Hiring FAQs</h2>
      <nav aria-label="Question topics">{topics.map(([label],i)=>
        <button key={label} aria-pressed={topic===i} onClick={()=>setTopic(i)}>{label}<ArrowRight size={17}/></button>)}</nav>
    </div>
    <div className={d.notes} key={topic}>{topics[topic][1].map(i=>questions[i])}</div>
  </div></section>;
}

const families=[
  ["Data & AI",ChartNoAxesCombined,/data|machine|nlp|generative/],
  ["Enterprise",Building2,/oracle|workday|salesforce|sap|servicenow/],
  ["Engineering",Braces,/.*/]
] as const;

export function Guides({roles}:{roles:{slug:string;title:string}[]}){
  const [query,setQuery]=useState("");
  const matches=roles.filter(role=>role.title.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className={d.index}><div className={s.wrap}>
    <div className={s.line}><h2>Related hiring guides</h2>
      <label className={d.indexSearch}><Search size={19}/><input aria-label="Find a hiring guide" type="search" placeholder="Find a role" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    {families.map(([title,Icon],i)=>{
      const group=matches.filter(role=>families.findIndex(([, ,test])=>test.test(role.slug))===i);
      return group.length?<div className={d.family} key={title}>
        <h3><Icon/>{title}</h3>
        <div>{group.map(role=><Link key={role.slug} href={"/hire/"+role.slug} prefetch={false}>{role.title} <ArrowUpRight size={16}/></Link>)}</div>
      </div>:null;
    })}
    {!matches.length&&<p>No matching guides. <button onClick={()=>setQuery("")}>Show all roles</button></p>}
  </div></section>;
}
