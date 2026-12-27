"use client";

import { useState } from "react";
import { ArrowUpRight, Database, Workflow, Boxes, UserRoundCheck } from "lucide-react";
import s from "./division.module.css";

const paths = [
  {
    title: "Order confirmed", note: "Salesforce sends the approved quote and its order reference. The integration service checks the account and product codes before creating an order in SAP.",
    steps: ["Quote approved", "Validate fields", "Create order", "Receive order ID"]
  },
  {
    title: "Missing customer ID", note: "The integration service stops the order before it reaches SAP. A ServiceNow task sends the missing account mapping to the data owner, with the original quote attached.",
    steps: ["Quote approved", "Missing ID", "Hold order", "Assign correction"]
  },
  {
    title: "Response lost", note: "SAP records the order, but its response times out. The integration service checks the original order reference and retrieves the existing ID before attempting another write.",
    steps: ["Quote approved", "Send request", "Timeout", "Recover order ID"]
  }
];

export function Trace() {
  const [index, choose] = useState(0);
  const current = paths[index];
  return <section className={s.dark}>
    <div className={s.wrap}>
      <div className={s.eyebrow}>Interactive architecture example</div>
      <h2>Follow an order from Salesforce to SAP</h2>
      <div className={s.tabs}>{paths.map(({title},i) => <button key={title} onClick={() => choose(i)} aria-pressed={i === index}>{title}</button>)}</div>
      <div key={index} aria-live="polite">
        <ol className={s.trace}>
          {[Database,Workflow,Boxes,UserRoundCheck].map((Icon,i) =>
            <li key={i} data-alert={index > 0 && index === i}>
              <Icon /><small>{["Salesforce", "Integration", "SAP", "Resolution"][i]}</small>
              <strong>{current.steps[i]}</strong>
            </li>)}
        </ol>
        <div className={s.traceResult}>
          <p className={s.explain}>{current.note}</p>
          <div><strong>{index===1 ? 0 : 1}</strong> SAP orders created</div>
          <div><strong>{index===1 ? 1 : 0}</strong> Manual corrections needed</div>
        </div>
      </div>
      <a className={s.more} href="/technology/services/enterprise-platforms/enterprise-automation-integration">Enterprise integration <ArrowUpRight /></a>
    </div>
  </section>;
}

const checks = [
  ["A business owner can define a correct answer", "Choose a process owner and document examples of acceptable and unacceptable results."],
  ["Approved data sources and access rules are known", "List permitted sources and test access using a restricted account."],
  ["A test set covers exceptions and ambiguous requests", "Collect anonymised cases and compare model responses against human decisions."],
  ["Someone reviews errors and can pause automation", "Assign an incident owner and rehearse the manual fallback."]
];

export function Readiness() {
  const [done, update] = useState<boolean[]>(checks.map(() => false));
  const count = done.filter(Boolean).length;
  const next = checks.find((_,i) => !done[i]);
  return <section className={s.wrap + " " + s.readiness}>
    <div>
      <div className={s.eyebrow}>AI readiness check</div>
      <h2>Is your use case ready for a pilot?</h2>
      <p>Tick the conditions your team can confirm today.</p>
      {checks.map(([question],i) => <label key={question}>
        <input type="checkbox" checked={done[i]} onChange={() => update(done.map((value,j) => j === i ? !value : value))} />{question}
      </label>)}
    </div>
    <div className={s.gauge} aria-live="polite">
      <div style={{background: "conic-gradient(#8158fd " + count * 90 + "deg, #ffffff45 0deg)"}}><strong>{count} / 4</strong></div>
      <div className={s.checkProgress}>{checks.map(([question],i)=><i key={question} data-ready={done[i]} />)}</div>
      <small>{count === 4 ? "Checks complete" : (4-count) + " remaining"} · Next step</small><p>{next ? next[1] : "Run a limited pilot with a small review group. Compare quality, time and cost with the existing process."}</p>
      <a className={s.more} href="/technology/services/data-ai/ai-enablement">AI engineering <ArrowUpRight /></a>
    </div>
  </section>;
}
