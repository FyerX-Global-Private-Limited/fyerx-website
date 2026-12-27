"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, ArrowLeft, Check, Factory, Ship, Globe2 } from "lucide-react";
import s from "./home.module.css";

const features = [
  {
    label: "Enterprise AI",
    title: <>Enterprise AI<br />that works.</>,
    copy: "FyerX builds AI into the systems your teams use every day, from checking invoices to resolving support requests.",
    image: "hero", action: "Explore our services", href: "#services"
  },
  {
    label: "Digital operations",
    title: <>A shipment<br />changes course.</>,
    copy: "See how a logistics team can connect carrier updates to customer orders and catch a delivery risk before the next dispatch.",
    image: "port", action: "Explore the scenario", href: "#industry"
  },
  {
    label: "Global consulting",
    title: <>Build your team<br />in India.</>,
    copy: "Bring platform consultants and software engineers into your delivery team for a release, a migration or a long-term role.",
    image: "strategy", action: "Compare hiring options", href: "#consulting"
  }
];

export function Opening({ children }: { children: React.ReactNode }) {
  const [panel, setPanel] = useState(0);
  return <>
    <Hero showLogistics={() => setPanel(1)} />
    {children}
    <Industry panel={panel} setPanel={setPanel} />
  </>;
}

function Hero({ showLogistics }: { showLogistics: () => void }) {
  const [index, select] = useState(0);
  const item = features[index];
  return <section aria-label="FyerX highlights" className={s.hero}>
    <div className={s.stage} data-slide={index}>
      <div className={s.scene} key={item.image}>
        <Image src={"/enterprise-" + item.image + ".webp"} alt="" fill priority={index === 0} sizes="100vw" unoptimized />
      </div>
      <div className={s.wrap}>
        <div key={item.label} className={s.lead} aria-live="polite">
          <h1>{item.title}</h1>
          <p>{item.copy}</p>
          <a href={item.href} onClick={index === 1 ? showLogistics : undefined} className={s.cta}>{item.action}<ArrowRight /></a>
        </div>
      </div>
      {index === 0 && <a className={s.peek} href="#invoice">
        <span>Invoice routing example</span>
        <strong>850 <em>/ 1,000</em></strong>
        Matched automatically
        <div aria-hidden="true">{Array.from({length:20},(_,i)=><i key={i} style={{animationDelay:i*0.045+"s"}} />)}</div>
        <b>Try your numbers <ArrowRight /></b>
      </a>}
    </div>
    <div className={s.wrap + " " + s.controls}>
      {features.map((feature, i) => <button key={feature.label} aria-pressed={i === index} onClick={() => select(i)}>
        <span>0{i + 1}</span> {feature.label}
      </button>)}
      <div>
        <button aria-label="Previous highlight" onClick={() => select((index + 2) % 3)}><ArrowLeft /></button>
        <button aria-label="Next highlight" onClick={() => select((index + 1) % 3)}><ArrowRight /></button>
      </div>
    </div>
  </section>;
}

const scenarios = [
  {
    name: "Manufacturing", icon: Factory, image: "factory",
    title: "A critical part fails inspection. Can the line keep moving?",
    description: "A quality hold in SAP changes the stock available for the next shift. A plant planner needs to know which work orders are at risk before moving people or equipment.",
    steps: ["Match the blocked batch to open production orders.", "Check alternate inventory against approved part specifications.", "Show the planner which orders can run and which need a decision."],
    metric: "Minutes from quality hold to a revised production schedule",
    href: "enterprise-platforms/sap", link: "SAP consulting"
  },
  {
    name: "Logistics", icon: Ship, image: "port",
    title: "A vessel is delayed. Which customers need a call?",
    description: "One container can carry stock for dozens of orders. A revised arrival date is only useful when the service desk can see which delivery promises it affects.",
    steps: ["Connect each container to the order lines it carries.", "Compare the latest arrival estimate with promised dates and local stock.", "Draft updates in Salesforce for the account owner to approve."],
    metric: "Share of affected customers contacted before the delivery deadline",
    href: "enterprise-platforms/salesforce", link: "Salesforce consulting"
  },
  {
    name: "Shared services", icon: Globe2, image: "consultants",
    title: "A new hire starts on Monday. Is every system ready?",
    description: "HR has a start date, IT has a device request and the hiring manager has a list of tools. Each team sees only part of the onboarding process.",
    steps: ["Start a ServiceNow workflow from the approved employee record.", "Request role-based access and flag exceptions for the system owner.", "Check the device and account status together before day one."],
    metric: "Percentage of new hires with working access on their first day",
    href: "enterprise-platforms/servicenow", link: "ServiceNow consulting"
  }
];

function Industry({ panel, setPanel }: { panel: number; setPanel: (i: number) => void }) {
  const scenario = scenarios[panel];
  return <section id="industry" className={s.industry}>
    <div className={s.wrap}>
      <div className={s.label}>Industry scenarios</div>
      <h2>Decisions on the ground</h2>
      <div className={s.tabs}>
        {scenarios.map(({ name, icon: Icon }, i) => <button key={name} aria-pressed={panel === i} onClick={() => setPanel(i)}>
          <Icon />{name}
        </button>)}
      </div>
      <div className={s.story} key={scenario.image} aria-live="polite">
        <div className={s.photo}>
          <Image src={scenario.image === "consultants" ? "/fx-consultants.webp" : "/enterprise-" + scenario.image + ".webp"} fill sizes="(max-width:800px) 100vw, 42vw" alt="" unoptimized />
        </div>
        <div>
          <h3>{scenario.title}</h3>
          <p>{scenario.description}</p>
          <ol>{scenario.steps.map(step => <li key={step}><Check />{step}</li>)}</ol>
          <div className={s.metric}><small>What to measure</small>{scenario.metric}</div>
          <a href={"/technology/services/" + scenario.href}>{scenario.link}<ArrowUpRight /></a>
        </div>
      </div>
    </div>
  </section>;
}

const stages = [
  ["Scope", "Choose a decision worth automating", "Review recent cases with the people who handle them. Establish the current cost per case, where mistakes occur and which decisions need approval.", "Process map and baseline measures"],
  ["Prove", "Test against difficult cases", "Replay incomplete requests, conflicting records and unusual exceptions. Compare the output with an experienced reviewer and agree when the model should defer.", "Evaluation set and release criteria"],
  ["Deploy", "Introduce the change in stages", "Run the new workflow alongside the current one. Start with a small user group, trace each action and practise restoring the previous version.", "Release plan and rollback procedure"],
  ["Operate", "Give the service an owner", "Assign incident response, review rejected recommendations and track cost per completed task. Retest the workflow whenever a model or source system changes.", "Monitoring dashboard and support runbook"]
];

export function Delivery() {
  const [step, choose] = useState(0);
  return <section className={s.delivery}>
    <div className={s.wrap}>
      <div className={s.label}>AI delivery and governance</div>
      <h2>What it takes to go live</h2>
      <div className={s.track}>
        {stages.map(([title], i) => <button key={title} aria-pressed={step === i} onClick={() => choose(i)}>
          <span />{title}
        </button>)}
      </div>
      <div className={s.phase} aria-live="polite" key={step}>
        <h3>{stages[step][1]}</h3>
        <div><p>{stages[step][2]}</p><strong>{stages[step][3]}</strong></div>
      </div>
    </div>
  </section>;
}

type Blueprint = { title: string; slug: string; outputs: string[]; question: string };

export function BlueprintLibrary({ items }: { items: Blueprint[] }) {
  const [active, preview] = useState(0);
  const item = items[active];
  return <div className={s.split}>
    <div className={s.sticky}>
      <h2>Plan your next programme</h2>
      <p>Explore sample project scopes, dependencies and deliverables before you write a brief or choose a team.</p>
      <Link href="/technology/case-studies">Browse all blueprints <ArrowRight /></Link>
      <div className={s.stack} aria-hidden="true">
        <div key={item.slug} style={{ background: ["#ddd7ff","#ffd0bb","#b3eeeb","#ffe3a8","#f9cadf","#c4ddff"][active] }}>
          <small>Sample deliverables</small>
          <strong>{item.title}</strong>
          {item.outputs.slice(0,3).map(output => <span key={output}><Check size={17} />{output}</span>)}
        </div>
      </div>
    </div>
    <div className={s.library}>
      {items.map(({ slug, question, title }, index) =>
        <Link key={slug} href={"/technology/case-studies/" + slug} onMouseEnter={() => preview(index)} onFocus={() => preview(index)}>
          <small>{title}</small><h3>{question}</h3><ArrowUpRight />
        </Link>)}
    </div>
  </div>;
}
