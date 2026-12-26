"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Workflow, Layers, Cloud, Database, ChartSpline,
  BrainCircuit, Languages, CodeXml, Server, Sparkles, Network, Infinity as DevOps, ShieldCheck,
  Users, Boxes, PanelsTopLeft, Smartphone, ListChecks, ChartColumn, Coffee } from "lucide-react";
import type { HiringRole } from "@/lib/network/roles";
import s from "./network.module.css";

const icons = [Workflow, Layers, Cloud, Database, ChartSpline, BrainCircuit, Languages, CodeXml,
  Server, Sparkles, Network, DevOps, ShieldCheck, Users, Boxes, PanelsTopLeft, Smartphone, ListChecks, ChartColumn, Coffee];

export function Specialties({items}:{items:Pick<HiringRole,"slug"|"specialty"|"skills">[]}) {
  const track = useRef<HTMLDivElement>(null);
  const [start,setStart] = useState(true);
  const [end,setEnd] = useState(false);
  function move(direction:number) {
    const el=track.current;
    if (el) el.scrollBy({left:direction*el.clientWidth,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  return <section className={s.explore}>
    <div className={s.wrap}>
      <div className={s.line}>
        <h2>Explore by specialty</h2>
        <div className={s.arrows}>
          <button disabled={start} onClick={()=>move(-1)} aria-label="Previous specialties"><ArrowLeft size={19}/></button>
          <button disabled={end} onClick={()=>move(1)} aria-label="More specialties"><ArrowRight size={19}/></button>
        </div>
      </div>
      <div className={s.track} ref={track} onScroll={event=>{
        const el=event.currentTarget;
        setStart(el.scrollLeft<2);
        setEnd(el.scrollLeft+el.clientWidth>=el.scrollWidth-2);
      }}>
        {items.map(({slug,specialty,skills},i)=>{
          const Icon=icons[i] || CodeXml;
          return <a key={slug} href={"/network?role="+slug+"#directory"}>
            <Icon size={34} strokeWidth={1.7}/><ArrowUpRight size={19}/>
            <strong>{specialty}</strong><small>{skills.slice(0,2).join(" · ")}</small>
          </a>;
        })}
      </div>
    </div>
  </section>;
}