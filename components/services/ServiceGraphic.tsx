"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { marks } from "./ServiceStudio";
import s from "./graphic.module.css";

type Story = {
  interpretation:string;
  kind:string;
  name:string;
  labels:string[];
  variant:number;
  values:number[];
};

function diagram({kind,variant,values}:Story) {
  const bend = 24 + variant * 8;
  const left = 74, mid = 240, right = 406;
  switch (kind) {
    case "merge":
      return { points:[[85,57],[85,202],[390,130]],
        path:`M85 57 C${180+bend} 57 180 130 320 130 H390 M85 202 C${180+bend} 202 180 130 320 130 H390` };
    case "loop":
      return {points:[[95,180],[240,48],[385,180]],
        path:`M95 180 Q${95-bend} 48 240 48 Q${385+bend} 48 385 180 C385 ${212+bend/2} 95 ${212+bend/2} 95 180Z`};
    case "network":
      return {points:[[85,78],[395,78],[240,211]],
        path:`M85 78 Q${120+bend} 78 240 130 Q${360-bend} 78 395 78 M240 130 V211`};
    case "steps":
      return {points:[[left,205],[mid,130],[right,55]],
        path:`M74 205 H${120+bend} V130 H${293+bend} V55 H406`};
    case "timeline":
      return {points:[[left,76],[mid,182],[right,76]],
        path:`M74 76 V130 H240 V182 M240 130 H406 V76 M${15+bend} 130 H74 M406 130 H${465-bend}`};
    case "route":
      return {points:[[left,190],[mid,70],[right,190]],
        path:`M74 190 C${74+bend} 190 ${240-bend} 70 240 70 S${406-bend} 190 406 190`};
    case "compare":
      return {points:values.map((value,i)=>[74+166*i,212-162*value/Math.max(...values)]),path:""};
    case "audit":
      return {points:values.map((_,i)=>[102,48+i*82]),path:""};
    default:
      return {points:[[mid,49],[mid,130],[mid,211]],path:""};
  }
}

export function Graphic({slug,story,outputs}:{slug:keyof typeof marks;story:Story;outputs:string[]}) {
  const Mark=marks[slug];
  const [index,select]=useState(0);
  const [cycle, replay]=useState(0);
  function show(next:number) {
    select(next);
    replay(value=>value+1);
  }
  const {points,path}=diagram(story);
  const {values,variant,kind}=story;
  return <figure className={s.canvas} data-graphic={story.name}>
    <header><Mark key={cycle} className={s.symbol} aria-hidden="true"/><small>Illustrative example</small><strong>{story.name}</strong>
        <button onClick={()=>replay(cycle+1)} aria-label="Replay infographic">↻</button>
      </header>
    <div className={s.plot}>
      <svg key={cycle} aria-hidden="true" viewBox="0 0 480 260">
        {path && <>
          <path d={path} fill="none" stroke="currentColor" strokeOpacity=".19" strokeWidth="5"/>
          <path key={index} className={s.flow} style={{animationDuration:1.6+variant*.11+"s"}} d={path} fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" pathLength="100"/>
        </>}
        {kind==="network" && <circle cx="240" cy="130" r={12+variant} fill="var(--accent)"/>}
        {kind==="timeline" && Array.from({length:27+variant},(_,i)=>
          <path key={i} d={`M${30+i*420/(26+variant)} 121 v18`} stroke="currentColor" opacity=".35"/>)}
        {points.map(([x,y],i)=>{
          const fraction=values.length ? values[i]/values[0] : 0;
          const width=kind==="funnel" ? 420*fraction : 246*fraction;
          const paint=i===index ? "var(--accent)" : "currentColor";
          const timing={animationDelay:(80+variant*28)*i+"ms",animationDuration:500+variant*61+"ms"};
          return <g key={i} fill={paint} opacity={index===i?1:.38}>
            {kind==="compare" && <rect style={timing} className={s.column} x={x-43} y={y} width="86" height={245-y} rx="12"/>}
            {kind==="audit" && <>
              <rect x="188" y={y-10} width="246" height="20" rx="10" opacity=".17"/>
              <rect style={timing} className={s.line} x="188" y={y-10} width={width} height="20" rx="10"/>
            </>}
            {kind==="funnel" && <rect style={timing} className={s.line} x={240-width/2} y={y+27} width={width} height="11" rx="5"/>}
            {path && <circle cx={x} cy={y} r={i===index?36:24} opacity=".22"/>}
          </g>;
        })}
      </svg>
      {points.map(([x,y],i)=><button key={i} aria-pressed={i===index}
        style={{left:x/480*100+"%",top:y/260*100+"%"}} onClick={()=>show(i)}>
        {story.labels[i]}
      </button>)}
    </div>
    <p className={s.insight}>{story.interpretation}</p>
    <figcaption>
      <button aria-label="Previous deliverable" onClick={()=>show((index+2)%3)}><ArrowLeft/></button>
      <span aria-live="polite"><small>Deliverable {index+1} / 3</small><strong key={index}>{outputs[index]}</strong></span>
      <button aria-label="Next deliverable" onClick={()=>show((index+1)%3)}><ArrowRight/></button>
    </figcaption>
  </figure>;
}
