"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, ArrowLeft, Check, Factory, Ship, Globe2, Headphones, Cloud, Code2, ArrowDown, Clock, Files, GitCompare, UserCheck, Activity } from "lucide-react";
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
    image: "port", color:"#ffd675", action: "Explore the scenario", href: "#industry"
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
    <Hero showLogistics={() => setPanel(scenarios.findIndex(item => item.image === "port"))} />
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
    name:"IT services", icon:Headphones, image:"support", color:"#b9a5ff",
    title:"One outage. Hundreds of tickets. Where should IT start?",
    description:"When sign-in fails across offices, each employee sees a separate problem. An AI assistant can group similar reports so the service desk can investigate the cause once.",
    steps:["Group reports by application, location and error.", "Ask the incident lead to confirm a shared cause.", "Link related tickets in ServiceNow and send one status update."],
    metric:"Time from the first report to a confirmed incident",
    href:"enterprise-platforms/servicenow", link:"ServiceNow consulting",
    data:["Service desk","120","reports","96 linked","24 to review"], share:80
  },
  {
    name:"Software", icon:Code2, image:"software", color:"#84e7ca",
    title:"Should the next release reach every customer?",
    description:"A software team has changed its billing API. A staged rollout lets engineers compare the new version with the previous one before exposing every account.",
    steps:["Route a small share of requests to the new version.", "Compare failed payments and response times.", "Expand the rollout or revert if errors exceed the agreed limit."],
    metric:"Failed payments per 1,000 attempts on each version",
    href:"cloud-devops/devops-ci-cd",link:"DevOps and release engineering",
    data:["Release traffic","1,000","requests","100 new version","900 previous version"], share:10
  },
  {
    name:"Cloud", icon:Cloud, image:"cloud", color:"#86ccff",
    title:"Which team owns the jump in cloud spend?",
    description:"A cloud provider’s bill shows an increase after a product launch. Platform engineers need to distinguish customer demand from idle infrastructure.",
    steps:["Group usage by product, environment and team.", "Compare cost per transaction before and after launch.", "Send unassigned resources to their owners for review."],
    metric:"Cloud cost per completed transaction",
    href:"cloud-devops/reliability-cost",link:"Cloud reliability and cost",
    data:["Resource inventory","200","resources","150 assigned","50 unassigned"], share:75
  },
  {
    name: "Manufacturing", icon: Factory, image: "factory", color:"#ff996d",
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
    name: "Shared services", icon: Globe2, image: "consultants", color:"#fca1c8",
    title: "A new hire starts on Monday. Is every system ready?",
    description: "HR has a start date, IT has a device request and the hiring manager has a list of tools. Each team sees only part of the onboarding process.",
    steps: ["Start a ServiceNow workflow from the approved employee record.", "Request role-based access and flag exceptions for the system owner.", "Check the device and account status together before day one."],
    metric: "Percentage of new hires with working access on their first day",
    href: "enterprise-platforms/servicenow", link: "ServiceNow consulting"
  }
];

function Industry({ panel, setPanel }: { panel: number; setPanel: (i: number) => void }) {
  const scenario = scenarios[panel];
  const root = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  return <section id="industry" ref={root} data-entered={entered} className={s.industry}
    style={{"--sector":scenario.color} as CSSProperties}>
    <div className={s.wrap}>
      <div className={s.label}>Industry scenarios</div>
      <h2>How technology teams solve problems</h2>
      <div className={s.tabs} role="group" aria-label="Industry scenarios">
        {scenarios.map(({ name, icon: Icon }, i) => <button key={name} aria-pressed={panel === i} onClick={() => setPanel(i)}>
          <Icon />{name}
        </button>)}
      </div>
      <div aria-live="polite"><div className={s.story} key={scenario.image}>
        <div className={s.photo}>
          {scenario.data ? <div className={s.console}>
            <div><scenario.icon /> {scenario.data[0]}</div>
            <div className={s.ring}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="53" />
                <circle cx="60" cy="60" r="53" pathLength="100" strokeDasharray={scenario.share+" 100"} />
              </svg>
              <strong>{scenario.data[1]}</strong>{scenario.data[2]}
            </div>
            <div className={s.key}><span>{scenario.data[3]}</span><span>{scenario.data[4]}</span></div>
            <small>Illustrative breakdown</small>
          </div> : <Image src={scenario.image === "consultants" ? "/fx-consultants.webp" : "/enterprise-" + scenario.image + ".webp"} fill sizes="(max-width:800px) 100vw, 42vw" alt="" unoptimized />}
        </div>
        <div>
          <h3>{scenario.title}</h3>
          <p>{scenario.description}</p>
          <ol>{scenario.steps.map(step => <li key={step}><Check />{step}</li>)}</ol>
          <div className={s.metric}><small>What to measure</small>{scenario.metric}</div>
          <a href={"/technology/services/" + scenario.href}><BrandLogo label={scenario.link} size={26} gap={4} badge/>{scenario.link}<ArrowUpRight /></a>
        </div>
      </div></div>
    </div>
  </section>;
}

const stages = [
  ["Scope", "Which decisions stay with finance?", "The assistant reads the invoice and matches it to an order. Accounts payable keeps control of exceptions and every payment approval.", "Review rules", "Supplier and invoice number", "Order and receipt match", "Finance approval"],
  ["Test", "Catch the same bill twice.", "A supplier emails a replacement PDF with a different file name. We check that the system recognises the existing invoice and sends both copies to one reviewer.", "Duplicate check", "New attachment", "Existing supplier reference", "Hold for review"],
  ["Release", "Run both processes side by side.", "One finance team compares the assistant’s recommendations with its own decisions. While they investigate differences, only the existing process can update the ledger.", "Parallel review", "Read-only ledger connection", "Compare decisions", "Resolve disagreements"],
  ["Monitor", "What if a supplier changes its layout?", "A new invoice format can move the tax total into the wrong field. We track corrections by supplier so the support team can spot a pattern and retest the affected format.", "Correction history", "Tax field corrected", "Review supplier format", "Retest extraction"]
];

export function Delivery() {
  const [step, choose] = useState(0);
  const [, title, copy, heading, ...actions] = stages[step];
  return <section className={s.delivery}>
    <div className={s.wrap}>
      <div className={s.label}>AI in accounts payable</div>
      <h2>How we roll out invoice checks</h2>
      <div className={s.track}>
        {stages.map(([name], i) => <button key={name} aria-pressed={step === i} onClick={() => choose(i)}>
          <span />{name}
        </button>)}
      </div>
      <div className={s.phase} aria-live="polite" key={step}>
        <div className={s.invoiceFlow} style={{color:["#d0baff","#ffb685","#85ead9","#ffb9d8"][step]}}>
          <b>{heading}</b>
          {actions.map((action, i) => {
            const Mark = [Files, GitCompare, UserCheck, Activity][(step+i)%4];
            return <div key={action} style={{animationDelay:i*.16+"s"}}><Mark aria-hidden />{action}</div>;
          })}
        </div>
        <div><h3>{title}</h3><p>{copy}</p></div>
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
      <p>Compare project scopes, dependencies and deliverables before you write a brief or choose a team.</p>
      <Link href="/technology/case-studies">Browse all blueprints <ArrowRight /></Link>
      <div className={s.stack} aria-hidden="true">
        <div key={item.slug} style={{ background: ["#ddd7ff","#ffd0bb","#b3eeeb","#ffe3a8","#f9cadf","#c4ddff"][active] }}>
          <small>Project deliverables</small>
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

const needs = [
  ["Automate a process", "Bring a week of exceptions.", "Choose a task your team repeats and identify the cases people still need to review. Estimate that workload with the invoice example below.", "#invoice", "Model the workload"],
  ["Connect existing systems","Follow one record.", "Pick an order, account or incident that your team enters twice. Trace where each update belongs and who needs to see it.", "#systems", "Trace an order"],
  ["Add specialist skills","Define the first deliverable.", "Start with the change your team needs to ship. We can scope a consultant assignment, a permanent role or an offshore team around that work.", "#consulting", "Compare staffing options"]
];

export function StartingPoint() {
  const [choice,setChoice] = useState(0);
  const [,title,copy,href,action] = needs[choice];
  return <section className={s.start + " " + s.wrap}>
    <div>
      <h2>What needs to change?</h2>
      {needs.map(([name],i)=><button key={name} aria-pressed={i===choice} onClick={()=>setChoice(i)}>{name}<ArrowDown /></button>)}
    </div>
    <div key={choice} data-choice={choice} aria-live="polite">
      <h3>{title}</h3><p>{copy}</p><a href={href}>{action} <ArrowRight /></a>
    </div>
  </section>;
}

const orderFlow = [
  ["Salesforce","Sales approves a quote","Account, product and pricing details travel with one order reference."],
  ["SAP","Finance checks the order","The integration checks customer and tax records before SAP books the sale."],
  ["ServiceNow","IT resolves exceptions","If a customer code is missing, the correct team gets a task with the order reference. Once corrected, the order can resume."]
];

export function Systems() {
  return <section id="systems" className={s.systems}>
    <div className={s.wrap}>
      <div className={s.label}>Enterprise integration</div>
      <h2>One order across three systems</h2>
      <ol>{orderFlow.map(([platform,heading,detail])=><li key={platform}>
        <b><BrandLogo label={platform} size={34} gap={10} badge/>{platform}</b><h3>{heading}</h3><p>{detail}</p>
      </li>)}</ol>
      <Link href="/technology#order-trace">Try the order simulator <ArrowRight /></Link>
    </div>
  </section>;
}

const offices = [
  ["London","Europe/London","Review support issues from the morning and agree which fixes can go into the next release."],
  ["New York","America/New_York","Walk through test results before the US team takes over deployment and incident response."],
  ["Singapore","Asia/Singapore","Resolve open design questions before the Singapore team signs off for the day."]
];

export function Handover() {
  const [office,select] = useState(0);
  const [date,setDate] = useState<Date | null>(null);
  useEffect(()=>setDate(new Date()),[]);
  const [city,zone,brief] = offices[office];
  function localTime(timeZone:string) {
    if (!date) return "—";
    const meeting = new Date(date);
    meeting.setUTCHours(office===1?14:9,0,0,0);
    return meeting.toLocaleTimeString("en-GB",{timeZone,hour:"2-digit",minute:"2-digit"});
  }
  return <section className={s.handover+" "+s.wrap}>
    <div className={s.label}>Offshore collaboration</div>
    <h2>When can both teams meet?</h2>
    <div className={s.locations}>{offices.map(([name],i)=>
      <button key={name} aria-pressed={i===office} onClick={()=>select(i)}>{name}</button>)}</div>
    <div className={s.clocks} aria-live="polite" key={city}>
      <div><Clock /> Bengaluru <strong>{localTime("Asia/Kolkata")}</strong></div>
      <div><Clock /> {city} <strong>{localTime(zone)}</strong></div>
      <p><b>Suggested handover today</b>{brief}</p>
    </div>
  </section>;
}
