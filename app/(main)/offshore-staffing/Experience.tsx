"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,ArrowUpRight,Pause,Play} from "lucide-react";
import c from "./Landing.module.css";

export function Motion(){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const parent=ref.current?.parentElement;
    if(!parent) return;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) if(entry.isIntersecting){
        entry.target.setAttribute("data-arrived","true");
        observer.unobserve(entry.target);
      }
    },{rootMargin:"0px 0px -4% 0px"});
    parent.querySelectorAll("section,figure,article").forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[]);
  return <div hidden ref={ref}/>;
}

type Option={label:string;path:string;image:number;scenario?:string};
const groups=[
  ["Enterprise",0,1,2,8,9],
  ["Data & AI",3,4,12,13,15,19],
  ["Engineering",10,11,14,16,17,18],
  ["Infrastructure",5,6,7]
] as const;

export function Roles({items,us}:{items:Option[];us:boolean}){
  const [category,setCategory]=useState(0);
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const [hover,setHover]=useState(false);
  const ref=useRef<HTMLElement>(null);
  const [, ...indices]=groups[category];
  const current=items[indices[active]];
  useEffect(()=>{
    if(paused||hover||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const interval=setInterval(()=>{
      const rect=ref.current?.getBoundingClientRect();
      if(rect&&rect.top<innerHeight&&rect.bottom>0)setActive(i=>(i+1)%indices.length);
    },5200);
    return ()=>clearInterval(interval);
  },[paused,hover,indices.length]);
  return <section ref={ref} id="specialists" className={c.section}>
    <small>{us?"US delivery teams":"Offshore hiring guides"}</small>
    <h2>Find your next specialist</h2>
    <div className={c.pills}>{groups.map(([label],i)=><button key={label} aria-pressed={category===i} onClick={()=>{
      setCategory(i);setActive(0);setPaused(true);
    }}>{label}</button>)}</div>
    <div className={c.browser} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocus={event=>{if(event.target.tagName==='A')setPaused(true)}}>
      <div>{indices.map((id,i)=><button key={id} aria-pressed={active===i} onClick={()=>{setActive(i);setPaused(true)}}>
        <BrandLogo label={items[id].label} size={26} gap={5} badge/>{items[id].label}<ArrowRight/></button>)}</div>
      <div className={c.slide}>
        <Image key={current.image} alt="" width={700} height={700} unoptimized src={"/offshore/"+current.image+".webp"}/>
        <button aria-label={paused?"Play role previews":"Pause role previews"} onClick={()=>setPaused(!paused)}>{paused?<Play/>:<Pause/>}</button>
        <Link prefetch={false} href={current.path}><small><BrandLogo label={current.label} size={27} gap={6} badge/>{current.label}</small><strong>{current.scenario}</strong>See hiring guide <ArrowUpRight/></Link>
      </div>
    </div>
  </section>
}

const milestones=[
  ["First conversation","What has to ship?","Send a real work item, target date and budget range. Identify who reviews the output and what access the work requires."],
  ["Candidate review","Who has done it before?","We compare the assignment with each candidate’s contribution to a similar project. Check availability, working hours and commercial fit together."],
  ["Technical interview","How do they make decisions?","Walk through a failed release or a change in scope. Ask the candidate to explain the trade-off and show what they would put in the handover."],
  ["First delivery","What counts as complete?","Agree on a small deliverable, a test account and a review window. Record the acceptance decision and any follow-up work in your own tracker."]
];

export function Journey(){
  const [index,setIndex]=useState(0);
  return <section className={c.journey}><div className={c.section}>
    <h2>From a brief to the first release</h2>
    <div className={c.track}>{milestones.map(([title],i)=><button key={title} aria-pressed={index===i} onClick={()=>setIndex(i)}>{title}</button>)}</div>
    <div key={index} className={c.stage}>
      <Image alt="" width={480} height={360} unoptimized src={"/offshore/"+[30,1,31,5][index]+".webp"}/>
      <div><h3>{milestones[index][1]}</h3><p>{milestones[index][2]}</p><button onClick={()=>setIndex((index+1)%4)}>{index===3?"Back to start":"Next step"} <ArrowRight/></button></div>
    </div>
  </div></section>
}
