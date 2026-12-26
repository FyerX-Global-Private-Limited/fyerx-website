"use client";

import {useState} from "react";
import {ArrowUpRight, ArrowRight, ArrowLeft, GraduationCap, Calendar, BookOpen, Award, Braces, ChartSpline, FlaskConical, BrainCircuit} from "lucide-react";
import type {TalentCaseStudy} from "@/data/talent-case-studies";
import s from "./network.module.css";

type Story=Pick<TalentCaseStudy,"title"|"clientName"|"slug"|"summary"|"metrics">;
export function Results({items}:{items:Story[]}){
  const [active,setActive]=useState(0);
  const current=items[active];
  return <section className={s.results}>
    <div className={s.wrap}>
      <div className={s.line}><h2>Inside a FyerX search</h2>
        <div className={s.arrows}>
          <button aria-label="Previous case study" onClick={()=>setActive((active+items.length-1)%items.length)}><ArrowLeft/></button>
          <button aria-label="Next case study" onClick={()=>setActive((active+1)%items.length)}><ArrowRight/></button>
        </div>
      </div>
      <div className={s.split} key={current.slug} aria-live="polite">
        <div><strong>{current.metrics[0].value}</strong>{current.metrics[0].label}</div>
        <div><b>{current.clientName}</b><h3>{current.title}</h3><p>{current.summary}</p>
          <a href={"/talent/case-studies/"+current.slug}>Read case study <ArrowUpRight/></a>
        </div>
      </div>
    </div>
  </section>;
}

export function Paths({options}:{options:{title:string;paths:string[][]}[]}){
  const [level,setLevel]=useState(0);
  const [index,setIndex]=useState(0);
  const {paths}=options[level];
  const [area,title,task]=paths[index];
  return <section className={s.wrap}>
    <div className={s.line}><h2>Practise for your interview</h2>
      <div className={s.switcher}>{options.map((group,i)=>
        <button key={group.title} aria-pressed={level===i} onClick={()=>{setLevel(i);setIndex(0)}}>{group.title}</button>)}</div>
    </div>
    <div className={s.practice}>
      <div>{paths.map(([,job],i)=><button key={job} aria-pressed={i===index} onClick={()=>setIndex(i)}>{job}<ArrowRight size={18}/></button>)}</div>
      <div key={title} aria-live="polite">
        <b>{area} / {title}</b><h3>{task}</h3>
        <a href="https://careers.fyerx.com">See current openings ↗</a>
      </div>
    </div>
  </section>;
}

const icons=[Award,BookOpen,GraduationCap,Calendar];
export function Library({groups}:{groups:{title:string;items:string[][]}[]}){
  const [active,setActive]=useState(0);
  return <section className={s.library}><div className={s.wrap}>
    <h2>Keep learning</h2>
    <div className={s.shelf}>{groups.map(({title},i)=>{
      const Icon=icons[i];
      return <button key={title} aria-pressed={i===active} onClick={()=>setActive(i)}><Icon/>{title}</button>;
    })}</div>
    <div key={active} className={s.courses}>{groups[active].items.map(([label,name,url])=>
      <a key={name} href={url} rel="noopener" target="_blank"><small>{label}</small>{name}<ArrowUpRight/></a>)}
    </div>
  </div></section>;
}

const sets=[
  [Braces,"Data preparation","Join product events with billing records and check what was known at prediction time.",["Python","SQL","Pandas","NumPy"]],
  [ChartSpline,"Forecasting","Model demand by week and test predictions against seasonal changes.",["Forecasting","Time series","Statsmodels","R"]],
  [FlaskConical,"Experimentation","Separate a genuine lift in conversion from changes in traffic mix.",["A/B testing","Causal inference","SciPy","Bayesian modelling"]],
  [BrainCircuit,"Machine learning","Train and validate a churn model before connecting it to the retention workflow.",["scikit-learn","XGBoost","TensorFlow","Feature engineering"]]
] as const;
export function SkillMap(){
  const [selection,setSelection]=useState(0);
  const [Icon,name,brief,skills]=sets[selection];
  return <section className={s.wrap}>
    <h2>Hire by technology</h2>
    <div className={s.lab}>
      <div>{sets.map(([Symbol,title],i)=>
        <button key={title} aria-pressed={selection===i} onClick={()=>setSelection(i)}><Symbol/>{title}<ArrowRight size={18}/></button>)}</div>
      <div key={name} data-focus={selection}>
        <Icon size={42}/><h3>{name}</h3><p>{brief}</p>
        <div>{skills.map(skill=><a key={skill} href={"/network?q="+encodeURIComponent(skill)+"#directory"}>{skill}<ArrowUpRight size={16}/></a>)}</div>
      </div>
    </div>
  </section>;
}
