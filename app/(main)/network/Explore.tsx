"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import type {HiringRole} from "@/lib/network/roles";
import Image from "next/image";
import d from "./details.module.css";
import {useState} from "react";
import {ArrowUpRight, ArrowRight, ArrowLeft, GraduationCap, Calendar, BookOpen, Award, Braces, ChartSpline, FlaskConical, BrainCircuit} from "lucide-react";
import type {TalentCaseStudy} from "@/data/talent-case-studies";
import s from "./network.module.css";

type Story=Pick<TalentCaseStudy,"title"|"clientName"|"slug"|"summary"|"metrics"> & Partial<Pick<TalentCaseStudy,"approach"|"challenge">>;
export function Results({items}:{items:Story[]}){
  const [active,setActive]=useState(0);
  const current=items[active];
  const detailed=!!current.challenge;
  return <section className={d.story} data-detailed={detailed}>
    <div className={s.wrap}>
      <div className={s.line}><h2>{detailed?"Technology staffing case studies":"Inside a FyerX search"}</h2>
        <div className={d.controls}>
          <button aria-label="Previous case study" onClick={()=>setActive((active+items.length-1)%items.length)}><ArrowLeft/></button>
          {active+1} / {items.length}
          <button aria-label="Next case study" onClick={()=>setActive((active+1)%items.length)}><ArrowRight/></button>
        </div>
      </div>
      {detailed&&<div className={d.clients}>{items.map((item,i)=>
        <button key={item.slug} aria-pressed={active===i} onClick={()=>setActive(i)}>{item.clientName}{item.clientName==="CGI"?" · "+item.title.split(" ")[0]:""}</button>)}</div>}
      <div className={d.spread} key={current.slug} aria-live="polite">
        <div className={d.photo}>
          <Image unoptimized src={"/updatedtalentimage/section11-"+(active%3+1)+".webp"} width={640} height={480} alt=""/>
          <b>{current.clientName}</b>
        </div>
        <div className={d.storyText}>
          <h3>{current.title}</h3><p>{current.challenge||current.summary}</p>
          {current.approach&&<details><summary>How we built the shortlist</summary>
            <ul>{current.approach.map(line=><li key={line}>{line}</li>)}</ul></details>}
          <dl>{current.metrics.map(({value,label})=><div key={label}>
            <dt>{label}</dt><dd>{value.replace(" business days","")} {value.includes("business days")&&<small>business days</small>}</dd>
          </div>)}</dl>
          <a href={"/talent/case-studies/"+current.slug}>Read case study <ArrowUpRight size={18}/></a>
        </div>
      </div>
    </div>
  </section>;
}

const hints:Record<string,string>={
  "Junior Java developer":"Show the request body, the validation rule and the 400 response. Then run a passing test with a valid payload.",
  "Reporting analyst":"Check the date range and table grain first. Count distinct orders before and after each join.",
  "Cloud support associate":"Identify the caller, resource and failed action. Use the log entry to explain the smallest permission change.",
  "QA engineer":"Replay the same payment request twice. Check both the order count and the actual number of charges.",
  "Frontend developer":"Tab through every control, open a dialog, close it and show where focus returns.",
  "Salesforce associate":"Compare what a requester and an approver can do. Include a rejected request.",
  "Data science intern":"Use the same split and metric for both models. Explain one case where your model was wrong.",
  "Full stack intern":"Trace one field from the browser to the saved record and demonstrate a failed submission.",
  "ServiceNow intern":"Walk through the requester, approver and fulfilment roles. Explain what happens on rejection.",
  "DevOps intern":"Show the workflow trigger, a failing check and how the next commit fixes it.",
  "Automation intern":"Wait for a visible result. Demonstrate that your test still works when the network slows down.",
  "AI intern":"Include one question the documents cannot answer. Check that the assistant cites its evidence."
};

export function Paths({options}:{options:{title:string;paths:string[][]}[]}){
  const [level,setLevel]=useState(0);
  const [index,setIndex]=useState(0);
  const {paths}=options[level];
  const [area,title,task]=paths[index];
  return <section className={d.session}>
    <div className={s.wrap}>
      <div className={d.picker}>
        <h2>Practise for your <em>interview.</em></h2>
        <div className={s.switcher}>{options.map((group,i)=>
          <button key={group.title} aria-pressed={level===i} onClick={()=>{setLevel(i);setIndex(0)}}>{group.title}</button>)}</div>
        <label>Choose your role<select value={index} onChange={e=>setIndex(Number(e.target.value))}>
          {paths.map(([,job],i)=><option key={job} value={i}>{job}</option>)}
        </select></label>
        <a href="https://careers.fyerx.com">See current openings <ArrowUpRight size={18}/></a>
      </div>
      <div className={d.deck}>
        <div key={title} aria-live="polite">
          <div className={s.line}><b>{area}</b><span>{index+1} / {paths.length}</span></div>
          <h3>{task}</h3>
          <details><summary>What to cover in your answer</summary><p>{hints[title]}</p></details>
        </div>
        <footer><button onClick={()=>setIndex((index+paths.length-1)%paths.length)}><ArrowLeft size={18}/> Previous</button>
          <button onClick={()=>setIndex((index+1)%paths.length)}>Next role <ArrowRight size={18}/></button></footer>
      </div>
    </div>
  </section>;
}

const icons=[Award,BookOpen,GraduationCap,Calendar];
const labels=["Certifications","Courses","Degrees","Webinars"];
export function Library({groups}:{groups:{title:string;items:string[][]}[]}){
  const [active,setActive]=useState(0);
  const Icon=icons[active];
  return <section className={d.library}><div className={s.wrap}>
    <div className={s.line}>
      <h2>Keep learning</h2>
      <div className={d.clients}>{groups.map(({title},i)=>
        <button key={title} aria-pressed={i===active} onClick={()=>setActive(i)}>{labels[i]}</button>)}</div>
    </div>
    <div key={active} className={d.books}>
      {groups[active].items.map(([label,name,url])=>
        <a key={name} href={url} rel="noopener" target="_blank">
          <span><BrandLogo label={label} size={28}><Icon size={26}/></BrandLogo>{label}</span><strong>{name}</strong>
          <small>{active===3?"View events":"Explore "+labels[active].toLowerCase()} <ArrowUpRight size={18}/></small>
        </a>)}
    </div>
  </div></section>;
}

const scienceSets=[
  [Braces,"Data preparation","Join product events with billing records and check what was known at prediction time.",["Python","SQL","Pandas","NumPy"]],
  [ChartSpline,"Forecasting","Model demand by week and test predictions against seasonal changes.",["Forecasting","Time series","Statsmodels","R"]],
  [FlaskConical,"Experimentation","Separate a genuine lift in conversion from changes in traffic mix.",["A/B testing","Causal inference","SciPy","Bayesian modelling"]],
  [BrainCircuit,"Machine learning","Train and validate a churn model before connecting it to the retention workflow.",["scikit-learn","XGBoost","TensorFlow","Feature engineering"]]
] as const;
export function SkillMap({role}:{role:HiringRole}){
  const sets=role.slug==="data-scientists"?scienceSets:[
    [Braces,"Core skills",role.brief,role.skills],
    [ChartSpline,"Implementation",role.delivery,role.technologies.slice(0,4)],
    [FlaskConical,"Project experience",role.choice,role.technologies.slice(4,8)],
    [BrainCircuit,"Technical interview",role.question,role.technologies.slice(8)]
  ] as const;
  const [selection,setSelection]=useState(0);
  const [Icon,name,brief,skills]=sets[selection];
  return <section className={s.wrap}>
    <h2>Hire by technology</h2>
    <div className={s.lab}>
      <div>{sets.map(([Symbol,title],i)=>
        <button key={title} aria-pressed={selection===i} onClick={()=>setSelection(i)}><Symbol/>{title}<ArrowRight size={18}/></button>)}</div>
      <div key={name} data-focus={selection}>
        <Icon size={42}/><h3>{name}</h3><p>{brief}</p>
        <div>{skills.map(skill=><a key={skill} href={"/network?q="+encodeURIComponent(skill)+"#directory"}><BrandLogo label={skill} size={22} gap={1} badge/>{skill}<ArrowUpRight size={16}/></a>)}</div>
      </div>
    </div>
  </section>;
}
