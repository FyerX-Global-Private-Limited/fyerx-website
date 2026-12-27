"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import s from "./division.module.css";

const choices = [
  ["Long-term ownership", "Permanent placement", "FTE", "Hire an employee directly onto your payroll. Define the first year’s responsibilities, reporting line and salary range before the search.", "permanent-recruitment", 6],
  ["A fixed project window", "Contract staffing", "C2C", "Bring in a specialist through a supplier for an agreed period. Set the rate, assignment scope and timesheet approval process.", "contract-staffing", 2],
  ["A possible permanent role", "Contract to hire", "C2H", "Begin with a paid contract. Agree on the review date, performance criteria and terms for a potential permanent offer.", "contract-to-hire", 4]
] as const;

export function ModelFinder() {
  const [active, select] = useState(0);
  const [, title, code, text, path] = choices[active];
  return <section id="talent-services" className={s.wrap + " " + s.block}>
    <div className={s.eyebrow}>Engagement models</div>
    <h2>What kind of commitment fits?</h2>
    <div className={s.choice}>
      <div>{choices.map(([label,,,,,icon],i) =>
        <button key={label} aria-pressed={active === i} onClick={() => select(i)}>
          <Image src={"/updatedtalentimage/section4-" + icon + ".webp"} width={60} height={60} alt="" unoptimized />
          {label}<ArrowRight />
        </button>)}</div>
      <article key={code} aria-live="polite">
        <strong>{code}</strong><h3>{title}</h3><p>{text}</p>
        <a href={"/offshore-staffing/" + path} className={s.more}>Explore {title.toLowerCase()} <ArrowRight /></a>
      </article>
    </div>
  </section>;
}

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
        <button key={role} aria-pressed={active === i} onClick={() => choose(i)}>{role}</button>)}</div>
      <article key={name} aria-live="polite">
        <div><small>Ask the candidate</small><h3>{question}</h3></div>
        <div><small>Listen for</small>{signals.map(signal => <span key={signal}><Check /> {signal}</span>)}</div>
      </article>
    </div>
  </section>;
}
