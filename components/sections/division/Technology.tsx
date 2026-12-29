"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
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
  return <section id="order-trace" className={s.dark}>
    <div className={s.wrap}>
      <div className={s.eyebrow}>Interactive architecture example</div>
      <h2>Follow an order from Salesforce to SAP</h2>
      <div className={s.tabs}>{paths.map(({title},i) => <button key={title} onClick={() => choose(i)} aria-pressed={i === index}>{title}</button>)}</div>
      <div key={index} aria-live="polite">
        <ol className={s.trace}>
          {[Database,Workflow,Boxes,UserRoundCheck].map((Icon,i) =>
            <li key={i} data-alert={index > 0 && index === i}>
              <BrandLogo label={["Salesforce", "", "SAP", ""][i]} size={70} badge><Icon /></BrandLogo>
              <small>{["Salesforce", "Integration", "SAP", "Resolution"][i]}</small>
              <strong>{current.steps[i]}</strong>
            </li>)}
        </ol>
        <div className={s.traceResult}>
          <p className={s.explain}>{current.note}</p>
          <div><strong>{index===1 ? 0 : 1}</strong> Orders in SAP</div>
          <div><strong>{index===1 ? 1 : 0}</strong> Manual corrections</div>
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

const architecture = [
  ["Real-time API","A checkout needs a price now.","Set a timeout and define what the customer sees when the pricing service is unavailable."],
  ["Event stream","Several teams need the same shipping update.","Publish a shipment event with a unique ID so each team can replay missed updates safely."],
  ["Scheduled batch","Finance closes the books overnight.","Agree a cut-off, check source and destination totals, and hold the report if they differ."]
];

export function Architecture() {
  const [choice,set] = useState(0);
  const [,need,decision] = architecture[choice];
  return <section className={s.arch}><div className={s.wrap}>
    <div className={s.eyebrow}>Integration architecture</div><h2>How fast does the answer need to arrive?</h2>
    <div className={s.tabs}>{architecture.map(([label],i)=><button key={label} aria-pressed={choice===i} onClick={()=>set(i)}>{label}</button>)}</div>
    <div className={s.route} key={choice} data-route={choice}>
      <div aria-hidden="true"><Database /><span><i/><i/><i/></span><Workflow /></div>
      <div><h3>{need}</h3><p>{decision}</p></div>
    </div>
  </div></section>;
}

export function UnitCost() {
  const [cost,setCost] = useState(150000);
  const [jobs,setJobs] = useState(50000);
  return <section className={s.wrap+" "+s.editorial}>
    <div><div className={s.eyebrow}>Cloud economics</div><h2>What does one completed job cost?</h2>
      <p>Compare months using the same workload. Include compute, storage and network charges for failed attempts in total spend.</p>
      <label className={s.wins}>Monthly spend · ₹{cost.toLocaleString("en-IN")}<input type="range" min="10000" max="500000" step="10000" value={cost} onChange={e=>setCost(+e.target.value)}/></label>
      <label className={s.wins}>Completed jobs · {jobs.toLocaleString("en-IN")}<input type="range" min="10000" max="200000" step="5000" value={jobs} onChange={e=>setJobs(+e.target.value)}/></label>
    </div>
    <div className={s.receipt} aria-live="polite"><small>Cost per completed job</small>
      <strong key={cost/jobs}>₹{(cost/jobs).toFixed(2)}</strong>
      <a className={s.more} href="/technology/services/cloud-devops/reliability-cost">Review cloud costs <ArrowUpRight /></a>
    </div>
  </section>;
}

export function Evaluation() {
  const [index,set] = useState(0);
  const tests = [
    ["Policy found","Can I return this item after 14 days?","Cite the current policy and check the item category before confirming eligibility."],
    ["Missing evidence","Does my exception extend the deadline?","Ask for the approval reference. Hand the question to a reviewer if it cannot be verified."],
    ["Restricted record","Can I see another customer’s refund?","Refuse access before retrieval and record the denied request without exposing account details."]
  ];
  return <section className={s.evidence}><div className={s.wrap}>
    <div><div className={s.eyebrow}>AI quality assurance</div><h2>When should an assistant stop?</h2>
      <div className={s.tabs}>{tests.map(([label],i)=><button key={label} aria-pressed={index===i} onClick={()=>set(i)}>{label}</button>)}</div>
    </div>
    <article key={index}><small>Customer request</small><h3>{tests[index][1]}</h3><small>Expected behaviour</small><p>{tests[index][2]}</p></article>
  </div></section>;
}
