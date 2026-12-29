"use client";

import { Demand } from "./Signals";
import { useState } from "react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import s from "./division.module.css";

export function Pipeline() {
  const [visits, setVisits] = useState(5000);
  const [rate, setRate] = useState(4);
  const [fit, setFit] = useState(30);
  const leads = visits * rate / 100;
  const qualified = leads * fit / 100;
  return <section className={s.calc}>
    <div className={s.wrap}>
      <div>
        <div className={s.eyebrow}>Interactive campaign planner</div>
        <h2>How much traffic turns into qualified demand?</h2>
        <p>Adjust the assumptions to model a month of enquiries. Use your own conversion rates for planning.</p>
        <label>Website visits <b>{visits.toLocaleString("en-IN")}</b><input type="range" min="1000" max="50000" step="500" value={visits} onChange={e => setVisits(+e.target.value)} /></label>
        <label>Visitors who enquire <b>{rate}%</b><input type="range" min="1" max="20" value={rate} onChange={e => setRate(+e.target.value)} /></label>
        <label>Enquiries that qualify <b>{fit}%</b><input type="range" min="0" max="100" step="5" value={fit} onChange={e => setFit(+e.target.value)} /></label>
      </div>
      <Demand visits={visits} leads={leads} qualified={qualified} fit={fit} />
    </div>
  </section>;
}

const audiences = [
  ["Operations","How much work does this remove?","Show the complete task, from the first upload to the exception queue.","Workflow walkthrough"],
  ["IT","Will it work with our stack?","Name the systems involved, the permissions required and what happens if an update fails.","Integration guide"],
  ["Finance","What does the first year cost?","Separate setup, training and support costs from the subscription. State the usage assumptions.","Cost comparison"]
];

export function Audience() {
  const [index,set] = useState(0);
  const [,question,answer,asset] = audiences[index];
  return <section className={s.audience}>
    <div className={s.wrap}>
      <div><div className={s.eyebrow}>B2B audience research</div>
        <h2>One purchase, three different questions</h2>
        <div className={s.tabs}>{audiences.map(([name],i)=>
          <button key={name} aria-pressed={index===i} onClick={()=>set(i)}>{name}</button>)}</div>
      </div>
      <article key={question} aria-live="polite"><h3>“{question}”</h3><p>{answer}</p><strong>{asset}</strong></article>
    </div>
  </section>;
}

export function Creative() {
  const [variant,set] = useState(0);
  return <section className={s.wrap+" "+s.editorial}>
    <div className={s.ad} key={variant} data-version={variant}>
      <Image src="/studio-0.webp" alt="" width={1152} height={768} unoptimized />
      <strong>{variant ? "Your commute, on mute." : "Meet the new headphones."}</strong>
    </div>
    <div><div className={s.eyebrow}>Creative testing</div>
      <h2>What makes a buyer stop scrolling?</h2>
      <p>Try two headlines for the same product. Keep the audience, offer and landing page fixed, then compare purchases per visit before choosing a winner.</p>
      <div className={s.tabs}>{["Product first","Benefit first"].map((name,i)=>
        <button key={name} aria-pressed={variant===i} onClick={()=>set(i)}>{name}</button>)}</div>
    </div>
  </section>;
}
