"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import { useState } from "react";
import { Check } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import s from "./division.module.css";

const roles = [
  ["ServiceNow", "An incident keeps moving between support groups. How would you find out why?", "Inspect assignment rules and recent routing history", "Check the service owner in the CMDB", "Test the fix against reopened incidents"],
  ["Salesforce", "A data import created duplicate accounts. How would you repair the records?", "Check external IDs and matching rules", "Preserve related opportunities and contacts", "Test the next import in a sandbox"],
  ["Data engineering", "A late source file changed yesterday’s sales total. What happens next?", "Trace affected partitions and reports", "Replay without double counting", "Notify downstream owners of revised figures"],
  ["Cloud & DevOps", "Latency doubles after a release. How do you decide whether to roll back?", "Compare traces across versions", "Check database compatibility before reverting", "Verify recovery against the service objective"]
];

export function Interview() {
  const [active, choose] = useState(0);
  const [name, question, ...signals] = roles[active];
  return <section className={s.interview}>
    <div className={s.wrap}>
      <div className={s.eyebrow}>Technical screening</div>
      <h2>Go beyond the résumé</h2>
      <div className={s.tabs}>{roles.map(([role], i) =>
        <button key={role} aria-pressed={active === i} onClick={() => choose(i)}><BrandLogo label={role} size={25} gap={6} badge/>{role}</button>)}</div>
      <article key={name} aria-live="polite">
        <div><small>Ask the candidate</small><h3>{question}</h3></div>
        <div><small>Listen for</small>{signals.map(signal => <span key={signal}><Check /> {signal}</span>)}</div>
      </article>
    </div>
  </section>;
}

const evidence = [
  ["Ownership","Which part did you personally ship?","A named change, the decision the candidate made and who approved it."],
  ["Troubleshooting","What failed the first time?","A specific symptom, how they isolated the cause and what stopped a repeat."],
  ["Handover","Who could run it without you?","A release checklist, an escalation route and an example of another engineer using both."]
];

export function Scorecard() {
  const [selected,set] = useState(0);
  const [,question,answer] = evidence[selected];
  return <section className={s.evidence}><div className={s.wrap}>
    <div><div className={s.eyebrow}>Shortlist review</div><h2>Compare the work behind each title</h2>
      <p>Use the same questions for each candidate. Have interviewers record their evidence independently before discussing a recommendation.</p>
      <div className={s.tabs}>{evidence.map(([name],i)=><button key={name} aria-pressed={selected===i} onClick={()=>set(i)}>{name}</button>)}</div>
    </div>
    <article key={selected}><small>Ask the candidate</small><h3>{question}</h3><small>Listen for</small><p>{answer}</p></article>
  </div></section>;
}

export function OfferCheck() {
  const tasks = ["The candidate has confirmed interest and notice period.","The manager has approved the rate or salary range.","Location, working hours and start date match.","Both sides know who owns the next decision."];
  const [done,set] = useState(tasks.map(()=>false));
  return <section className={s.wrap+" "+s.editorial}>
    <div><div className={s.eyebrow}>Offer preparation</div><h2>What could delay the start?</h2>
      <div className={s.progress} aria-live="polite">{done.filter(Boolean).length} of 4 confirmed
        <div>{done.map((value,i)=><i key={i} data-done={value}/>)}</div>
      </div>
    </div>
    <div className={s.tasks}>{tasks.map((text,i)=><label key={text}><input type="checkbox" checked={done[i]} onChange={()=>set(done.map((value,j)=>j===i?!value:value))}/>{text}</label>)}</div>
  </section>;
}
