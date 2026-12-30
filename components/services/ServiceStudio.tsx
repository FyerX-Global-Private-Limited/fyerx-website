"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import type { ServiceDivision } from "@/lib/service-articles";
import s from "./studio.module.css";

type Plan = {
  outputs: string[];
  input: string;
  result: string;
  hint: string;
};
type Props = { division: ServiceDivision; plan: Plan };

export function Showcase({division, plan}: Props) {
  const [index, select] = useState(0);
  const marketing = division === "marketing";
  const talent = division === "talent";
  function advance(delta: number) {
    select(current => (current + delta + plan.outputs.length) % plan.outputs.length);
  }
  return <figure className={s.scene} onPointerMove={event => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", ((event.clientX-rect.left)/rect.width-.5)*16+"deg");
    event.currentTarget.style.setProperty("--y", (.5-(event.clientY-rect.top)/rect.height)*14+"deg");
  }} onPointerLeave={event => {
    event.currentTarget.style.removeProperty("--x");
    event.currentTarget.style.removeProperty("--y");
  }}>
    <div className={s.art} data-step={index} aria-hidden="true">
      {talent ? <>
        <img src="/service-2.webp" alt="" className={s.man}/>
        <img src="/service-1.webp" alt="" className={s.woman}/>
      </> : <img src={marketing ? "/service-0.webp" : "/service-3.webp"} fetchPriority="high" alt=""/>}
      {marketing && <span className={s.flare}/>}
      {!marketing && !talent && <span className={s.scan}/>}
    </div>
    <figcaption>
      <button type="button" aria-label="Previous deliverable" onClick={()=>advance(-1)}><ArrowLeft/></button>
      <span aria-live="polite"><small>Deliverable {index+1} / 3</small><strong key={index}>{plan.outputs[index]}</strong></span>
      <button type="button" aria-label="Next deliverable" onClick={()=>advance(1)}><ArrowRight/></button>
    </figcaption>
  </figure>;
}

export function Brief({division, plan, title}: Props & {title:string}) {
  const [chosen, setChosen] = useState<string[]>([]);
  const message = [title,...chosen].join(" — ");
  return <div className={s.brief}>
    <div><small>Scope your enquiry</small><h2>What would you like FyerX to deliver?</h2>
    <p>Choose any starting points. You can edit the brief on the next page.</p></div>
    <div>
      {plan.outputs.map(item=>{
        const included=chosen.includes(item);
        return <button key={item} aria-pressed={included} onClick={()=>setChosen(included ? chosen.filter(x=>x!==item) : [...chosen,item])}>
          {item}{included ? <Check/> : <Plus/>}
        </button>;
      })}
      <a className={s.cta} href={`/contact?form=${division}&brief=${encodeURIComponent(message)}`}>Discuss {chosen.length ? "my brief" : "the scope"} <ArrowRight/></a>
    </div>
  </div>;
}

export function Model({division,plan}:Props) {
  const marketing=division==="marketing";
  const talent=division==="talent";
  const [volume,setVolume]=useState(talent ? 40 : 100);
  const [rate,setRate]=useState(marketing ? 20 : talent ? 50 : 80);
  const count=Math.round(volume*rate/100);
  const actual=count/volume*100;
  const alternateRate=rate<=90 ? rate+10 : rate-10;
  const difference=Math.abs(Math.round(volume*alternateRate/100)-count);
  return <section className={s.model} id="model">
    <div className={s.shell}>
      <div>
        <small>Interactive example · Illustrative figures</small>
        <h2>{plan.result}</h2>
        <p>{plan.hint}</p>
        <label>{plan.input}<b>{volume.toLocaleString("en-US")}</b>
          <input type="range" min="10" max={talent?200:1000} step="10" value={volume} onChange={e=>setVolume(Number(e.target.value))}/>
        </label>
        <label>Target share<b>{rate}%</b>
          <input type="range" min="0" max="100" step="5" aria-valuetext={rate+" percent"} value={rate} onChange={e=>setRate(Number(e.target.value))}/>
        </label>
        <span className={s.change}>At {alternateRate}%, you’d see {difference} {alternateRate>rate?"more":"fewer"} for the same volume.</span>
      </div>
      <div className={s.chart}>
        {marketing ? <div aria-hidden="true" className={s.ring} style={{background:"conic-gradient(var(--signal) "+actual+"%, #ffffff25 0)"}}/> :
          talent ? <div className={s.dots} aria-hidden="true">{Array.from({length:50},(_,i)=>
            <i key={i} style={{opacity:Math.max(.16,Math.min(1,actual/2-i)),transitionDelay:i*5+"ms"}}/>)}</div> :
          <div className={s.meter} aria-hidden="true"><div style={{width:actual+"%"}}/></div>}
        <div aria-live="polite" aria-atomic="true"><strong key={count}>{count}</strong> of {volume}<p>{plan.result}</p></div>
        <span>{volume-count} remaining · Rounded to whole units</span>
      </div>
    </div>
  </section>;
}

type Example = { title:string; input:string; decision:string; output:string };

export function Walkthrough({example, division}:{example:Example; division:ServiceDivision}) {
  const [step,setStep]=useState(0);
  const labels = {
    marketing:["The brief","Our approach","The handoff"],
    talent:["The requirement","Our approach","What you receive"],
    technology:["Starting point","Engineering decision","Delivery"]
  }[division];
  const descriptions=[example.input,example.decision,example.output];
  return <section className={s.story} id="example">
    <div className={s.shell}>
      <div><small>Worked example</small><h2>{example.title}</h2></div>
      <div className={s.sequence}>
        {labels.map((label,i)=><button key={label} onClick={()=>setStep(i)} aria-pressed={i===step}>
          <span>{i+1}</span>{label}
        </button>)}
        <div className={s.track}><div style={{width:(step+1)*100/3+"%"}}/></div>
        <p key={step} aria-live="polite">{descriptions[step]}</p>
        <button onClick={()=>setStep((step+1)%3)}>{step===2?"Start again":labels[step+1]} <ArrowRight/></button>
      </div>
    </div>
  </section>;
}