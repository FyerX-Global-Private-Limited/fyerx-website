"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Asterisk, Bot, Boxes, BrainCircuit, Check,
  CircleCheck, CloudCog, Database, FileText, Globe2, Layers, MessagesSquare,
  Network, Route, ScanText, ShieldCheck, Sparkles, UserRoundCheck, Workflow } from "lucide-react";
import s from "./home.module.css";

export function Hero() {
  return (
    <section className={s.hero + " " + s.wrap}>
      <div className={s.intro}>
        <div className={s.kicker}><Sparkles /> AI &amp; enterprise IT services</div>
        <h1>Put AI to work<br />in the systems<br />you <em>already use.</em></h1>
        <p>FyerX connects ServiceNow, SAP and Salesforce with your data so teams can resolve tickets, check invoices and follow up with customers faster.</p>
        <div className={s.actions}>
          <a className={s.primary} href="#contact">Discuss a project <ArrowRight /></a>
          <a href="#consulting">Find a consultant <ArrowUpRight /></a>
        </div>
      </div>
      <div className={s.art}>
        <Image src="/fx-architect.webp" width={1220} height={1220} unoptimized preload alt="An architect discussing a project with a colleague" />
        <div className={s.star}><Asterisk strokeWidth={3} /></div>
        <div className={s.ticket}>
          <span><MessagesSquare /> ServiceNow</span>
          <strong>Access request</strong>
          <div><i /><i /><i /></div>
          <small><Check /> Ready for approval</small>
        </div>
        <div className={s.chip}><BrainCircuit /> AI routing</div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "IT service desk", color: "#ccbaff", icon: MessagesSquare,
    headline: "Route access requests in ServiceNow.",
    text: "An employee needs access to a reporting tool. AI identifies the application and access level from the ticket. ServiceNow checks the policy and sends the request to the right approver.",
    steps: ["Read the request", "Check access rules", "Ask the owner to approve"],
    icons: [ScanText, ShieldCheck, UserRoundCheck],
    link: "enterprise-platforms/servicenow", cta: "ServiceNow services",
  },
  {
    title: "Finance operations", color: "#ffb384", icon: FileText,
    headline: "Catch invoice mismatches before payment.",
    text: "A supplier bills for more units than the warehouse received. Extract the invoice lines, compare them with purchase orders and goods receipts in SAP, and send the discrepancy to accounts payable.",
    steps: ["Extract invoice lines", "Match SAP records", "Flag the variance"],
    icons: [FileText, Database, ScanText],
    link: "enterprise-platforms/sap", cta: "SAP services",
  },
  {
    title: "Customer success", color: "#ffe372", icon: UserRoundCheck,
    headline: "Give account teams a head start on renewals.",
    text: "Before a renewal call, bring open support cases and usage changes into Salesforce. AI drafts an account summary with links to the records so the account owner can check each point.",
    steps: ["Collect account activity", "Draft a summary", "Review in Salesforce"],
    icons: [Layers, Bot, UserRoundCheck],
    link: "enterprise-platforms/salesforce", cta: "Salesforce services",
  },
  {
    title: "Cloud operations", color: "#99e6df", icon: CloudCog,
    headline: "Trace an outage back to a release.",
    text: "A checkout service slows down after deployment. Group related alerts, compare them with recent releases and put the rollback instructions in front of the on-call engineer.",
    steps: ["Group alerts", "Find the release", "Check the rollback plan"],
    icons: [CloudCog, Route, ShieldCheck],
    link: "cloud-devops/devops-ci-cd", cta: "DevOps services",
  },
];

const services = [
  { title: "AI engineering", icon: BrainCircuit, color: "#d7c6ff", link: "data-ai/ai-enablement",
    text: "Connect language models to approved documents and business systems. Test answers against real questions and route uncertain cases to a person." },
  { title: "Enterprise integration", icon: Workflow, color: "#ffbf9e", link: "enterprise-platforms/enterprise-automation-integration",
    text: "Keep orders, customer records and service requests in sync across SAP, Salesforce, Oracle and ServiceNow. Give operations teams a way to retry failed updates." },
  { title: "Data platforms", icon: Database, color: "#aee5ff", link: "data-ai/data-engineering-platforms",
    text: "Bring transactions and product events into a shared warehouse. Check data quality before a report refreshes or a model runs." },
  { title: "Application modernisation", icon: Boxes, color: "#ffe58e", link: "digital-transformation/application-modernisation",
    text: "Move legacy applications to APIs and cloud services in stages. Test each new component alongside the existing system before switching traffic." },
  { title: "Cloud & DevOps", icon: CloudCog, color: "#b7edcf", link: "cloud-devops/platform-engineering",
    text: "Standardise environments, automate release checks and give engineers the monitoring and rollback tools to run production services." },
];

export function Projects() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];
  return (
    <>
      <section id="capabilities" className={s.wrap + " " + s.services}>
        <div>
          <div className={s.kicker}><Layers /> Technology services</div>
          <h2>What it takes to run AI <em>in production.</em></h2>
          <Link href="/technology">Explore technology services <ArrowRight /></Link>
        </div>
        <div>{services.map(({ title, icon: Icon, color, link, text }, i) => (
          <details key={title} name="services" open={i === 0}>
            <summary><span style={{ background: color }}><Icon /></span>{title}</summary>
            <p>{text}</p>
            <Link href={"/technology/services/" + link}>Explore {title} <ArrowUpRight /></Link>
          </details>
        ))}</div>
      </section>
      <section className={s.lab}>
        <div className={s.wrap}>
          <div className={s.kicker}><Network /> Example workflows</div>
          <h2>Where does work <em>get stuck?</em></h2>
          <div className={s.switches}>
            {projects.map(({title, icon: Icon, color}, i) => (
              <button key={title} aria-pressed={selected === i} onClick={() => setSelected(i)}
                style={selected === i ? { background: color, color: "#111", borderColor: color } : undefined}>
                <Icon />{title}
              </button>
            ))}
          </div>
          <div className={s.demo} key={project.title} aria-live="polite">
            <div>
              <h3>{project.headline}</h3>
              <p>{project.text}</p>
              <Link href={"/technology/services/" + project.link}>{project.cta} <ArrowUpRight /></Link>
            </div>
            <ol style={{ background: project.color }}>
              {project.steps.map((step, i) => {
                const Icon = project.icons[i];
                return <li key={step}><Icon />{step}<CircleCheck /></li>;
              })}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

export function Consulting() {
  return (
    <section id="consulting" className={s.wrap + " " + s.consulting}>
      <div className={s.team}>
        <Image src="/fx-consultants.webp" unoptimized width={1220} height={813} alt="Two engineers reviewing work together" />
        <span><Globe2 /> India <ArrowRight /> Global teams</span>
      </div>
      <div>
        <div className={s.kicker}><UserRoundCheck /> Technology consulting</div>
        <h2>Bring the right specialist <em>into your team.</em></h2>
        <p>Need an SAP consultant for a cutover or a data engineer to own a pipeline? FyerX screens consultants in India for the work they’ve delivered, the tools they use and the hours they can overlap with your team.</p>
        <div className={s.actions}>
          <Link className={s.primary} href="/network">Browse profiles <ArrowRight /></Link>
          <Link href="/offshore-staffing">Offshore hiring <ArrowUpRight /></Link>
        </div>
      </div>
      <div className={s.choices}>
        <Link href="/offshore-staffing/permanent-recruitment">Hire permanently <ArrowUpRight /><small>Bring a specialist onto your payroll.</small></Link>
        <Link href="/offshore-staffing/contract-staffing">Contract a specialist <ArrowUpRight /><small>Cover a project or a specific release.</small></Link>
        <Link href="/offshore-staffing/contract-to-hire">Start with a contract <ArrowUpRight /><small>Review a permanent offer after a paid assignment.</small></Link>
      </div>
    </section>
  );
}
