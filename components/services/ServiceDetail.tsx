import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { serviceSummaries } from "@/data/service-summaries";
import samples from "@/data/service-work-samples.json";
import { SITE_URL } from "@/data/seo-metadata";
import { serviceDirectory, type ServiceEntry } from "@/lib/service-directory";
import { articleFor, divisionNames, findService, type ServiceDivision, type ServiceParams } from "@/lib/service-articles";
import searchMetadata from "@/data/service-search-metadata.json";
import { buildMetadata } from "@/lib/seo";
import { ServiceReference } from "./ServiceReference";
import ApprovedServiceNow from "./ApprovedServiceNow";
import { BriefProvider, Comparison, Readiness, Review, DivisionLink, Enquiry } from "./FieldGuide";
import { Graphic } from "./ServiceGraphic";
import stories from "./visual-stories.json";
import notes from "./field-notes.json";
import plans from "./service-plans.json";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Brief, Model, Walkthrough } from "./ServiceStudio";
import s from "./studio.module.css";

export type ServicePageProps = { params: Promise<ServiceParams> };

const serviceNowPath = "/technology/services/enterprise-platforms/servicenow";

const serviceTitles: Record<string, string> = {
  servicenow: "ServiceNow consulting and implementation",
  sap: "SAP consulting and implementation services",
  "oracle-fusion": "Oracle Fusion Cloud consulting services",
  salesforce: "Salesforce consulting and implementation services",
  "microsoft-business-applications": "Microsoft business application consulting",
  "application-modernisation": "Application modernisation services",
  "connected-experiences": "Connected digital experience services",
  "delivery-foundations": "Software delivery foundations",
  "data-engineering-platforms": "Data engineering and platform services",
  mlops: "Machine learning operations (MLOps)",
  "devops-ci-cd": "DevOps and CI/CD delivery services",
  "reliability-cost": "Cloud reliability and cost optimisation",
  "strategy-roadmap": "Technology strategy and roadmap consulting",
  "architecture-leadership": "Technology architecture and leadership advisory",
  "vendor-platform-decisions": "Technology vendor selection and platform evaluation",
  "transformation-planning": "Technology transformation planning",
  "it-contract-staffing": "IT contract staffing",
  "high-volume-staffing": "High-volume staffing services",
  "software-development-roles": "Software developer recruitment",
  "data-ai-talent": "Data and AI recruitment",
  "devops-cloud-talent": "DevOps and cloud recruitment",
  "paid-search": "Paid search management",
  "paid-social": "Paid social advertising",
  "website-ux-design": "Website design and UI/UX services",
};

function headingFor(entry: ServiceEntry) {
  return serviceTitles[entry.slug] || entry.label;
}

export function serviceMetadata(division: ServiceDivision, params: ServiceParams): Metadata {
  const entry = findService(division, params);
  if (!entry) notFound();
  const metadata: Record<string, { title: string; description: string }> = searchMetadata;
  return buildMetadata({
    path: entry.path,
    canonical: SITE_URL + entry.path,
    ...metadata[entry.slug],
    robots: "index,follow",
    ogType: "website",
  });
}

function StructuredService({entry, description}: {entry: ServiceEntry; description: string}) {
  const url = SITE_URL + entry.path;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {"@type": "Service", "@id": url + "#service", url, name: headingFor(entry), description,
        serviceType: headingFor(entry), category: entry.category,
        image: SITE_URL + notes[entry.slug as keyof typeof notes].image,
        provider: {"@type": "Organization", name: "FyerX Global Private Limited", url: SITE_URL}},
      {"@type": "BreadcrumbList", itemListElement: [
        {"@type": "ListItem", position: 1, name: "FyerX", item: SITE_URL},
        {"@type": "ListItem", position: 2, name: divisionNames[entry.division], item: SITE_URL + "/" + entry.division},
        {"@type": "ListItem", position: 3, name: entry.label, item: url},
      ]},
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Paragraphs({text}: {text: string}) {
  return <>{text.split(/\n+/).filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}</>;
}

export function ServiceDetail({division, params}: {division: ServiceDivision; params: ServiceParams}) {
  const entry = findService(division, params);
  if (!entry) notFound();
  const platform = entry.path === serviceNowPath;
  const plan = plans[entry.slug as keyof typeof plans];
  const note = notes[entry.slug as keyof typeof notes];
  const guide = {division, note};
  const help: Record<string,string> = {
    "strategy-consulting":"Marketing Strategy & Consulting",
    "demand-lead-generation":"Demand & Lead Generation",
    "search-ai-visibility":"Search & AI Visibility",
    "ai-marketing-automation":"AI Marketing & Automation",
    "performance-marketing":"Performance Marketing",
    "brand-digital-experience":"Brand & Digital Experience",
    "contract-staffing":"Contract Staffing",
    rpo:"RPO",
    "permanent-hiring":"Permanent Hiring",
    "executive-search":"Executive Search",
    "technology-recruitment":"IT & Tech Talent",
    "hr-advisory":"HR Advisory",
    "us-contract-staffing":"Contract Staffing",
    "remote-team-building":"IT & Tech Talent",
    servicenow:"ServiceNow Implementation & Support",
    "enterprise-platforms":"Enterprise Platforms",
    "data-ai":"Data & AI / Analytics",
    "cloud-devops":"Cloud & DevOps",
  };
  const choice = help[entry.slug] || help[entry.categorySlug] || "Other";
  const article = platform ? null : articleFor(entry);
  const example = platform ? {
    title:"A new starter has no laptop",
    input:"HR confirmed a start date. IT received an email, but nobody placed the hardware order.",
    decision:"Trigger a catalogue request from the HR event. Assign equipment and access to separate owners and flag overdue tasks.",
    output:"An onboarding workflow with a status view for HR and a test that catches duplicate requests."
  } : samples[entry.slug as keyof typeof samples];
  const team=divisionNames[division];
  const title=headingFor(entry);
  const description=serviceSummaries[entry.slug] || searchMetadata.servicenow.description;
  const related=serviceDirectory.filter(item=>item.division===division && item.categorySlug===entry.categorySlug && item.path!==entry.path);
  const talent=division==="talent";
  const tech=division==="technology";
  const start=talent?0:1;
  const end=talent?3:5;
  const scope=article?.sections.slice(start,end) ?? [];
  const chapters=article?.sections.slice(end) ?? [];
  const fact={
    marketing:["10","ways to interact with suppliers, on average, across a B2B buying journey.","McKinsey · B2B Pulse 2024","https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/five-fundamental-truths-how-b2b-winners-keep-growing","Which touchpoint actually moves a buyer to the next step?"],
    technology:["76%","of technology professionals in the DORA research used AI in their daily work.","Google Cloud · DORA 2025","https://cloud.google.com/blog/products/ai-machine-learning/sharing-new-dora-research-for-gen-ai-in-software-development","Where would you still require a human sign-off?"],
    talent:["39%","of existing skills could change or become outdated by 2030, according to employers surveyed in 2025.","World Economic Forum · Future of Jobs 2025","https://www.weforum.org/publications/the-future-of-jobs-report-2025/","Which skills must a new hire bring on day one?"]
  }[division];
  const hero=<header className={s.hero}>
    <div className={s.shell}>
      <div className={s.lead}>
        <nav aria-label="Breadcrumb"><Link href={"/"+division}>FyerX {team}</Link> / {entry.category}</nav>
        <h1>{title}</h1>
        <p>{description}</p>
        <a className={s.cta} href="#brief">{talent?"Plan your hire":tech?"Scope your project":"Build your brief"} <ArrowDownRight/></a>
        <a className={s.secondary} href="#example">See an example ↓</a>
      </div>
      <div className={s.scene}><Graphic slug={entry.slug as keyof typeof stories} key={entry.slug} outputs={plan.outputs} story={stories[entry.slug as keyof typeof stories]}/></div>
    </div>
  </header>;
  const services=article && <section className={s.scope} id="service-scope">
    <div className={s.shell}>
      <div><small>{entry.label}</small>
        <h2>{talent?"Where we can help":tech?"How FyerX can help":"What we work on"}</h2>
        <p>{article.intro}</p>
      </div>
      <div>{scope.map((item,i)=><details key={item.title} open={i===0} name={"scope-"+entry.slug}>
        <summary><span>0{i+1}</span>{item.title}</summary><Paragraphs text={item.body}/>
      </details>)}</div>
    </div>
  </section>;
  const context=<section className={s.context}><div className={s.shell}>
    <strong>{fact[0]}</strong><div><p>{fact[1]}</p><a href={fact[3]}>{fact[2]} ↗</a></div>
    <h3>{fact[4]}</h3>
  </div></section>;
  const story=<Walkthrough key={entry.path} example={example} division={division}/>;
  const model=<Model slug={entry.slug as keyof typeof stories} plan={plan} division={division}/>;
  const brief=<section id="brief" className={s.shell}><Brief key={entry.path} division={division} plan={plan}/></section>;
  return <article className={s.page} data-team={division}>
    <BriefProvider key={entry.path}>
    <StructuredService entry={entry} description={description}/>
    {hero}
    {talent ? <>{story}<Comparison {...guide}/>{services}{context}{model}{brief}</> :
      tech ? <>{model}{services}<Comparison {...guide}/>{story}{brief}{context}</> :
      <>{context}<Comparison {...guide}/>{services}{brief}{story}{model}</>}
    <Review {...guide} result={plan.result} input={plan.input}/>
    <Readiness {...guide}/>
    {article ? <>
      <section className={s.guide} id="delivery"><div className={s.shell}>
        <div><small>FyerX {team}</small><h2>{talent?"A hiring manager’s guide":tech?"Delivery in detail":"Marketing decisions in detail"}</h2>
          <Paragraphs text={article.sections[talent?3:0].body}/>
          <ServiceReference entry={entry}/>
        </div>
        <div>
          {(talent?chapters.slice(1):chapters).map((chapter,i)=><details key={chapter.title} open={i===0} id={"section-"+(i+(talent?5:6))}>
            <summary>{chapter.title}</summary>
            <Paragraphs text={chapter.body}/>
          </details>)}
        </div>
      </div></section>
      <section className={s.faq} id="questions"><div className={s.shell}>
        <h2>Frequently asked questions</h2>
        <div>{article.faqs.map(item=><details key={item.question}>
          <summary>{item.question}</summary><Paragraphs text={item.answer}/>
        </details>)}</div>
      </div></section>
    </> : <ApprovedServiceNow/>}
    <DivisionLink division={division} team={team} title={title}/>
    <section className={s.related} id="related"><div className={s.shell}>
      <h2>Related {division} services</h2>
      {related.map(item=><Link key={item.path} href={item.path}>{item.label}<ArrowUpRight/></Link>)}
      <a className={s.cta} href="#enquiry">Contact {team} <ArrowDownRight/></a>
    </div></section>
    <Enquiry division={division} title={title} choice={choice}/>
    </BriefProvider>
  </article>;
}
