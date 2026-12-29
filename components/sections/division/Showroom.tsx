"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, MoveHorizontal } from "lucide-react";
import { MARKETING_HOME_CASE_STUDIES as studies } from "@/data/marketing-case-studies";
import { BrandLogo } from "@/components/ui/BrandLogo";
import s from "./Experience.module.css";

const cases=["onroadz","sayyam","adro"].flatMap(slug=>studies.filter(entry=>entry.slug===slug));
const titles=["Local search for car rentals","Finding a wealth adviser","Selling apparel through paid social"];

export function Work(){
  const [i,select]=useState(0);
  const item=cases[i];
  return <section id="work" className={s.section} data-mode="work">
    <div className={s.wrap}>
      <small>Selected work</small><h2>Campaigns in numbers</h2>
      <div className={s.gallery}>
        <div className={s.index}>{cases.map((entry,j)=>
          <button key={entry.slug} onClick={()=>select(j)} aria-pressed={j===i}>
            {entry.clientName}<ArrowUpRight/>
          </button>)}
          <a href="/marketing/case-studies">All marketing work <ArrowRight/></a>
        </div>
        <article key={item.slug} className={s.feature} aria-live="polite">
          <Image src={item.imageSrc} alt={item.clientName+" campaign"} width={620} height={560}/>
          <div>
            <h3>{titles[i]}</h3>
            {item.metrics.map(({label,value},j)=><div key={label} style={{animationDelay:j*.1+"s"}}>
              <strong aria-label={value}>
                {Array.from(value,(char,k)=> /\d/.test(char)
                  ? <span aria-hidden="true" key={k}>
                      <span style={{animationDelay:(j+k)*.075+"s"}}>
                        {(Number(char)+7)%10}<br/>{(Number(char)+9)%10}<br/>{char}
                      </span>
                    </span>
                  : <span key={k} aria-hidden="true">{char}</span>)}
              </strong> {label}
            </div>)}
            <a href={"/marketing/case-studies/"+item.slug}>Read the case study <ArrowUpRight/></a>
          </div>
        </article>
      </div>
    </div>
  </section>;
}

export function CreativeTest(){
  const [split,setSplit]=useState(100);
  const [cost,setCost]=useState(20000);
  const [orders,setOrders]=useState(50);
  return <section className={s.section}><div className={s.wrap+" "+s.split}>
    <div className={s.wipe}>
      {["Cloud backup for your team","Recover the file you just deleted"].map((text,i)=>
        <div key={text} style={i?{clipPath:"inset(0 0 0 "+split+"%)"}:{}}>
          <small>{i?"Benefit first":"Product first"}</small>
          <strong>{text}</strong>
          <div aria-hidden="true">{Array.from({length:16},(_,j)=><i key={j} style={{rotate:j*11+"deg",animationDelay:-j*.12+"s"}}/>)}</div>
        </div>)}
      <span style={{left:"clamp(22px, "+split+"%, calc(100% - 22px))"}}><MoveHorizontal/></span>
      <input type="range" aria-label="Compare ad headlines" value={split} onChange={e=>setSplit(+e.target.value)}/>
    </div>
    <div>
      <small>Creative testing</small><h2>Which headline earns the sale?</h2>
      <p>Slide between two openings for the same offer. Keep the audience and landing page fixed, then compare the cost of a completed purchase.</p>
      <div className={s.switches}>
        <button aria-pressed={split===100} onClick={()=>setSplit(100)}>Product first</button>
        <button aria-pressed={split===0} onClick={()=>setSplit(0)}>Benefit first</button>
      </div>
      <label>Ad spend <b>₹{cost.toLocaleString("en-IN")}</b>
        <input type="range" min="1000" max="100000" step="1000" value={cost} onChange={e=>setCost(+e.target.value)}/>
      </label>
      <label>Confirmed purchases <b>{orders}</b>
        <input type="range" min="1" max="250" value={orders} onChange={e=>setOrders(+e.target.value)}/>
      </label>
      <output className={s.cost}>₹{(cost/orders).toLocaleString("en-IN",{maximumFractionDigits:2})} per purchase</output>
    </div>
  </div></section>;
}

const briefs = [
  [
    "Launch a product",
    "CinePebble",
    "cinepebble",
    "A waitlist before opening night",
    "We gave film fans a first look at the product and a reason to register before release. The sign-up page became the first test of demand.",
    "strategy-consulting/go-to-market-strategy",
  ],
  [
    "Build a pipeline",
    "Sayyam",
    "sayyam",
    "From a search to an investor call",
    "We built pages around the questions people ask before choosing a wealth adviser. Over six months, Sayyam could trace enquiries back to organic search.",
    "demand-lead-generation/account-based-marketing",
  ],
  [
    "Grow online sales",
    "Adro",
    "adro",
    "Two channels, two buying moments",
    "For Adro, social ads introduced the collection and search caught shoppers looking for it. We measured each channel against the orders it generated.",
    "performance-marketing/landing-page-optimisation",
  ],
  [
    "Reposition a brand",
    "Workdayz",
    "workdayz",
    "One catalogue for six workwear brands",
    "We gave each range a distinct identity and a common design system. Buyers could compare uniforms across industries in a single sales conversation.",
    "brand-digital-experience/brand-strategy-identity",
  ],
];

const steps=[
  ["Product screens","Pre-launch signups"],
  ["Search visibility","Investor enquiries"],
  ["Google Ads","Meta Ads"],
  ["Brand identities","Brand assets"]
];
const metricOrder=[[1,0],[0,2],[1,0],[0,2]];
export function CampaignDesk(){
  const [i,set]=useState(0);
  const [step,show]=useState(1);
  const [,name,slug,title,body,path]=briefs[i];
  const study=studies.find(entry=>entry.slug===slug)!;
  const metric=study.metrics[metricOrder[i][step]];
  return <section className={s.section}>
    <div className={s.wrap}>
      <small>Campaign strategy</small><h2>Choose your brief</h2>
      <div className={s.switches}>{briefs.map(([label],j)=>
        <button key={label} aria-pressed={i===j} onClick={()=>{set(j);show(1)}}>{label}</button>)}</div>
      <div className={s.split} key={slug}>
        <div className={s.exhibit} data-case={i}>
          <a href={"/marketing/case-studies/"+slug}>{name} <ArrowUpRight/></a>
          <div className={s.result} key={step} aria-live="polite">
            <strong>{metric.value}</strong>{metric.label}
            <div aria-hidden="true">
              {i===0 && Array.from({length:5},(_,j)=><Image key={j} src={study.imageSrc} alt="" width={260} height={220}
                style={{transform:"translate("+j*7+"%,"+j*6+"%) rotate("+(j*5-12)+"deg)",animationDelay:j*.08+"s"}}/>)}
              {i===1 && ["Search","Adviser page","Enquiry"].map((name,j)=><span key={name} style={{animationDelay:j*.16+"s",marginLeft:j*10+"%"}}>{name}</span>)}
              {i===2 && ["Google Ads","Meta Ads"].map((name,j)=><span key={name} style={{width:j?"100%":"64%",opacity:step===j?1:.65}}><BrandLogo label={name} size={26} badge/>{j?"12×":"7×"}</span>)}
              {i===3 && Array.from({length:6},(_,j)=><span key={j} style={{animationDelay:j*.09+"s"}}>W</span>)}
            </div>
          </div>
          <div className={s.switches}>{steps[i].map((name,j)=><button key={name} aria-pressed={step===j} onClick={()=>show(j)}>{name}</button>)}</div>
        </div>
        <div><h3>{title}</h3><p>{body}</p><a href={"/marketing/services/"+path}>Explore the service <ArrowUpRight/></a></div>
      </div>
    </div>
  </section>;
}

const channels=[
  ["Google Ads","Paid search","Catch buyers as they compare options."],
  ["LinkedIn","B2B campaigns","Reach the people who choose a supplier."],
  ["Meta Ads","Paid social","Put the product in front of new buyers."],
  ["HubSpot","Lead nurturing","Follow up after a buyer asks for details."],
  ["Google Analytics","Measurement","Trace visits through to confirmed orders."]
];
export function Channels(){
  const [active,set]=useState(0);
  return <div className={s.channels}>
    <div>{channels.map(([name,label],i)=>
      <button key={name} aria-label={label} aria-pressed={active===i} onClick={()=>set(i)} onFocus={()=>set(i)} onMouseEnter={()=>set(i)}>
        <BrandLogo label={name} size={28}/>
      </button>)}</div>
    <div key={active} aria-live="polite">{channels[active][2]}</div>
  </div>;
}
