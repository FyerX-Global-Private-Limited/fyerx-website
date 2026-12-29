import { BrandLogo } from "@/components/ui/BrandLogo";
import { Fields } from "@/components/sections/division/Signals";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import { Actions, Closing, Directory, divisionMetadata } from "@/components/sections/division/Shared";
import s from "@/components/sections/division/division.module.css";
import { TECH_FAQS, TECH_PRIORITY_CARDS } from "@/data/technology-home";
import { TECHNOLOGY_CASE_STUDIES } from "@/data/technology-case-studies";
import { Trace, Readiness, Architecture, Evaluation, UnitCost } from "@/components/sections/division/Technology";

export const generateMetadata = () => divisionMetadata("technology");

const platforms = [
  ["ServiceNow", "Service requests, IT operations and workflow automation", "servicenow"],
  ["SAP", "S/4HANA processes, finance and supply chain integration", "sap"],
  ["Salesforce", "Sales pipelines, service operations and CRM integration", "salesforce"],
  ["Oracle Fusion", "ERP and HCM workflows, interfaces and reporting", "oracle-fusion"],
  ["Microsoft", "Dynamics 365, Power Platform and business applications", "microsoft-business-applications"],
];

const priorities = [
  ["Enterprise platforms", "Replace email approvals with traceable workflows across finance, HR and IT.", "enterprise-platforms/enterprise-automation-integration"],
  ["Application modernisation", "Separate the parts of a legacy application that change most often and release them independently.", "digital-transformation/application-modernisation"],
  ["Data and AI", "Define trustworthy data sources and build retrieval, evaluation and monitoring into AI applications.", "data-ai/ai-enablement"],
  ["Cloud engineering", "Standardise infrastructure, automate deployments and connect operating costs to product usage.", "cloud-devops/platform-engineering"],
  ["Process automation", "Route repeatable tasks through rules and leave an exception queue for judgement calls.", "digital-transformation/process-automation"],
  ["Architecture advisory", "Compare integration constraints, operating costs and exit options before choosing a platform.", "strategic-advisory/architecture-leadership"]
];

export default function TechnologyPage() {
  return <div className={s.division + " " + s.technology}>
    <section className={s.wrap + " " + s.techHero}>
      <div>
        <div className={s.eyebrow}>Technology consulting and engineering</div>
        <h1>Modernise the systems your business <em>runs on.</em></h1>
        <p>FyerX connects enterprise applications, modernises cloud infrastructure and builds AI into the daily work of finance, service and operations teams.</p>
        <Actions primary="Discuss a project" secondary="Explore services" href="#priorities" />
      </div>
      <Image src="/updatedmainpage/Technology.webp" width={1528} height={1280} alt="Enterprise applications, cloud services and data engineering" priority />
    </section>
    <Trace />
    <section id="priorities" className={s.block + " " + s.wrap}>
      <div className={s.eyebrow}>Digital transformation services</div>
      <h2>Where does change start?</h2>
      <div className={s.priorities}>
        {priorities.map(([name, detail, path], i) => <Link key={path} href={"/technology/services/" + path}>
          <Image src={TECH_PRIORITY_CARDS[i].image} width={500} height={400} alt="" />
          <div><h3>{name}</h3><p>{detail}</p></div><ArrowUpRight />
        </Link>)}
      </div>
    </section>
    <section className={s.platforms}>
      <div className={s.wrap}>
        <div><div className={s.eyebrow}>Platform expertise</div><h2>Connect the systems of record</h2>
          <p>Decide where a customer, employee or order record belongs. Define which systems may update it, how quickly changes must travel and who handles a mismatch.</p>
        </div>
        <div>{platforms.map(([name, use, slug]) => <Link href={"/technology/services/enterprise-platforms/" + slug} key={slug}>
          <h3><BrandLogo label={name} size={40} gap={12} badge/>{name}</h3><p>{use}</p><ArrowUpRight />
        </Link>)}</div>
      </div>
    </section>
    <Architecture />
    <Fields page="technology" />
    <Evaluation />
    <Readiness />
    <section id="approach" className={s.flow}>
      <div className={s.wrap}>
        <div className={s.eyebrow}>Migration planning</div><h2>Protect the business during cutover.</h2>
        <ol>
          <li><h3>Map dependencies</h3><p>Identify upstream jobs, downstream reports, service owners and business dates that limit the release window.</p></li>
          <li><h3>Rehearse the switch</h3><p>Use a representative dataset to time the migration. Reconcile totals and record the last safe point for a rollback.</p></li>
          <li><h3>Confirm stability</h3><p>Monitor error rates and delayed jobs after release. Transfer alerts and recovery instructions to the support team.</p></li>
        </ol>
      </div>
    </section>
    <section className={s.wrap + " " + s.editorial}>
      <Image src="/contact/contact-technology.webp" width={600} height={750} alt="Technology team reviewing a delivery plan" />
      <div>
        <div className={s.eyebrow}>Delivery blueprints</div>
        <h2>What goes into a statement of work?</h2>
        <p>Use these project blueprints to compare scope, responsibilities and expected outputs with your own brief.</p>
        {TECHNOLOGY_CASE_STUDIES.map(item => <Link className={s.file} key={item.slug} href={"/technology/case-studies/" + item.slug}>
          {item.title}<ArrowUpRight />
        </Link>)}
        <Link className={s.more} href="/technology/case-studies">All blueprints <ArrowRight /></Link>
      </div>
    </section>
    <section className={s.recovery}>
      <Image src="/studio-6.webp" width={1152} height={768} unoptimized alt="Cloud infrastructure in a data centre" />
      <div className={s.wrap}><div className={s.eyebrow}>Incident recovery</div><h2>Can the team restore service without losing an order?</h2>
        <p>During a recovery drill, pause new writes, restore the last verified backup and replay missing transactions. Check order totals with finance before reopening checkout.</p>
        <Link className={s.more} href="/technology/services/cloud-devops/platform-engineering">Platform engineering <ArrowRight /></Link>
      </div>
    </section>
    <UnitCost />
    <section className={s.calendar}><div className={s.wrap}>
      <div className={s.eyebrow}>Operational handover</div><h2>What your team takes over</h2>
      <ol>{[["Architecture","A system map","Trace data flows, dependencies and permissions back to a named owner."],["Operations","A recovery guide","Give the on-call team the exact checks, escalation contacts and rollback steps for a failed release."],["Engineering","A release rehearsal","Have the receiving team deploy a change and restore the previous version while the delivery team observes."]].map(([group,title,body])=>
        <li key={group}><b>{group}</b><h3>{title}</h3><p>{body}</p></li>)}</ol>
    </div></section>
    <Directory title="Technology services" division="technology" />
    <Closing division="technology" questions={TECH_FAQS} heading="Planning an engagement" brief="Which system needs to change?">
      <p>Share the workflow, the platforms involved and any release constraints. We’ll identify the technical decisions that need attention first.</p>
    </Closing>
  </div>;
}
