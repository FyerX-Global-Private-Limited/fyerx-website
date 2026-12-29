import { InvoiceFlow, Fields } from "@/components/sections/division/Signals";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, BrainCircuit, Workflow, Database, Boxes, CloudCog, Route, Plus } from "lucide-react";
import MainHeader from "@/components/layout/main/Header";
import SiteFooter from "@/components/layout/shared/SiteFooter";
import { connection } from "next/server";
import { headers } from "next/headers";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/data/seo-metadata";
import { blogCards } from "@/lib/editorial/store";
import { insightTopics } from "@/data/blog-topics";
import TestimonialsCTA from "@/components/sections/main/TestimonialsCTA";
import { StaffingLogos } from "./(main)/network/Showcase";
import { metadataForPath } from "@/lib/seo";
import { Opening, Delivery, BlueprintLibrary, StartingPoint, Systems, Handover } from "./HomeStudio";
import Image from "next/image";
import { TECHNOLOGY_CASE_STUDIES } from "@/data/technology-case-studies";
import s from "./home.module.css";

const homepageMetadata = metadataForPath("/");
const title = "Enterprise AI, IT Services & Technology Consulting | FyerX Global";
const description = "FyerX Global provides AI engineering, enterprise IT services, SAP, Salesforce and ServiceNow consulting, cloud modernisation and offshore teams in India.";

const metadata: Metadata = {
  ...homepageMetadata,
  title: { absolute: title },
  description,
  openGraph: { ...homepageMetadata.openGraph, title, description, images: ["/enterprise-hero.webp"] },
  twitter: { ...homepageMetadata.twitter, title, description, images: ["/enterprise-hero.webp"] },
  verification: {
    ...homepageMetadata.verification,
    other: {
      ...homepageMetadata.verification?.other,
      "msvalidate.01": "355E214250583797E5A4AF248FB4698B",
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host")?.split(":")[0].toLowerCase();
  if (host?.endsWith(".hostingersite.com")) {
    return { ...metadata, robots: { index: false, follow: false } };
  }
  return metadata;
}

function Insights() {
  const technology = blogCards({ topic: "technology" }, 2);
  const talent = blogCards({ topic: "talent" }, 2);
  const latest = [technology[0], talent[0], technology[1], talent[1]].filter(Boolean);
  // Isolated previews have no editorial database. Link directly to published reading.
  const articles = latest.length ? latest.map(article => ({
    title: article.title, topic: insightTopics[article.topic].label, href: "/blog/" + article.slug,
  })) : [
    { topic: "Technology", title: "5 Technologies That Could Completely Change How Indian Businesses Operate in 2027", href: "https://fyerx.com/blog/5-technologies-transforming-indian-businesses-2027" },
    { topic: "Talent", title: "Your US Team Needs Five Engineers in India. Should You Hire a Team or Five Individuals?", href: "https://fyerx.com/blog/offshore-engineering-team-vs-individual-hires" },
    { topic: "Technology", title: "How Does Google Maps Know There Is a Traffic Jam Before You Reach It?", href: "https://fyerx.com/blog/how-google-maps-predicts-traffic-jams" },
    { topic: "Talent", title: "Can Your US Tech Team Hire Engineers in India Without Opening an Office?", href: "https://fyerx.com/blog/hire-engineers-in-india-without-a-local-office" },
  ];
  return <div className={s.reading}>
    {articles.map(article => (
      <a key={article.href} href={article.href} target="_blank" rel="noopener">
        <span>{article.topic}</span><h3>{article.title}</h3><ArrowUpRight aria-hidden="true" />
      </a>
    ))}
  </div>;
}


const capabilities = [
  { name: "AI engineering", Icon: BrainCircuit, color: "#693cea", path: "data-ai/ai-enablement",
    body: "Build assistants that cite internal records, respect access permissions and escalate decisions that need human review." },
  { name: "Enterprise integration", Icon: Workflow, color: "#d74219", path: "enterprise-platforms/enterprise-automation-integration",
    body: "Connect SAP, Oracle, Salesforce and ServiceNow through APIs. Track a transaction across systems and recover failed updates without duplicating orders." },
  { name: "Data engineering", Icon: Database, color: "#08757e", path: "data-ai/data-engineering-platforms",
    body: "Reconcile operational records in a shared data platform. Set freshness checks and assign owners before reports or models depend on the data." },
  { name: "Application modernisation", Icon: Boxes, color: "#be245e", path: "digital-transformation/application-modernisation",
    body: "Replace legacy components in stages. Compare old and new results on the same transactions before switching users to the new service." },
  { name: "Cloud platforms", Icon: CloudCog, color: "#2559ce", path: "cloud-devops/platform-engineering",
    body: "Give product teams repeatable environments, shared monitoring and a way to trace cloud spend back to the services they run." },
  { name: "DevOps and reliability", Icon: Route, color: "#99580c", path: "cloud-devops/devops-ci-cd",
    body: "Automate release checks, connect incidents to recent deployments and give on-call engineers a tested recovery path." }
];

function Services() {
  return <section className={s.wrap + " " + s.block} id="services">
    <div className={s.label}>Technology services</div>
    <div className={s.split}>
      <h2>What we build</h2>
      <div>
        <p>A single customer order can pass through a storefront, a warehouse, a finance system and a support queue. FyerX designs the connections between them and builds the software each team uses.</p>
        <Link href="/technology">All technology services <ArrowRight /></Link>
      </div>
    </div>
    <div className={s.services}>
      {capabilities.map(({ name, Icon, color, path, body }) =>
        <Link href={"/technology/services/" + path} key={name}>
          <Icon style={{ color }} /><h3>{name}</h3><p>{body}</p><ArrowUpRight />
        </Link>)}
    </div>
  </section>;
}

const programmes = [
  "Which service requests need a named owner before you automate routing?",
  "Can you trace a model’s answer back to an approved data source?",
  "Which applications should move together during a cloud migration?",
  "Where can you replace a legacy component without disrupting orders?",
  "What gets lost between a signed deal and the first invoice?",
  "Which investments need to come first in a multi-year technology programme?"
];

function Blueprints() {
  return <section className={s.block + " " + s.wrap}>
    <div className={s.label}>Delivery blueprints</div>
    <BlueprintLibrary items={TECHNOLOGY_CASE_STUDIES.map(({ title, slug, outputs, summary }, index) => ({
      title, slug, outputs, question: programmes[index] || summary,
    }))} />
  </section>;
}

function Consulting() {
  return <section className={s.consult} id="consulting">
    <div className={s.wrap}>
      <div className={s.label}>Technology consulting and staffing</div>
      <h2>Global delivery teams, built in India</h2>
      <div className={s.pair}>
        <Image src="/enterprise-strategy.webp" alt="Technology leaders discussing an architecture plan" width={1150} height={767} unoptimized />
        <div>
          <p>FyerX is based in Bengaluru. We help teams in India, the US, the UK and Europe hire engineers and consultants for enterprise programmes.</p>
          <p>We match people to the decisions they’ll own. For an AI rollout, that might mean testing model answers, maintaining data pipelines or controlling cloud access. For an SAP migration, it might mean reconciling every opening balance.</p>
          <Link className={s.cta} href="/network">Explore the talent network <ArrowRight /></Link>
        </div>
      </div>
      <div className={s.models}>
        <Link href="/offshore-staffing/permanent-recruitment"><h3>Permanent hiring</h3><p>Hire directly onto your payroll for long-term ownership of a product or platform.</p>Explore FTE placement <ArrowUpRight /></Link>
        <Link href="/offshore-staffing/contract-staffing"><h3>Contract staffing</h3><p>Bring in a specialist for a defined period with agreed rates, responsibilities and hours.</p>Explore C2C staffing <ArrowUpRight /></Link>
        <Link href="/offshore-staffing/contract-to-hire"><h3>Contract to hire</h3><p>Start with a paid assignment and set a review date to consider a permanent position.</p>Explore C2H <ArrowUpRight /></Link>
      </div>
    </div>
  </section>;
}

const questions = [
  ["Can we start with just one process?", "Yes. Choose a frequent task with a clear outcome, such as classifying incoming service requests. Bring a few anonymised examples, the current routing rules and the cost of a wrong assignment. We use those to define the first test."],
  ["How do you evaluate an AI system before release?", "We compare the proposed workflow with your current process using a separate set of past cases. We review incorrect answers, missed escalations, time saved and cost per task with the business owner before agreeing on a release threshold."],
  ["Can we keep our current ERP and CRM?", "Yes. We first review the APIs, event feeds and permissions available in your existing systems. Where an integration is limited, we agree which steps can run automatically and where an operator needs to intervene."],
  ["Who controls access to enterprise data?", "Your system owners define permitted sources, roles and actions. During design we document what the model receives, what appears in logs and how to revoke access. Sensitive actions can require a separate approval."],
  ["Should we commission a project or hire a consultant?", "For a defined outcome with several dependencies, ask for a delivery plan with milestones and acceptance criteria. If your team already owns the roadmap and needs a particular skill, a consultant can work directly with your technical lead."],
  ["What determines the cost of an offshore team?", "The mix of roles, seniority, contract length and overlap with your working day affects the estimate. Start with the responsibilities that need continuous cover, then identify the specialists needed only during a release."]
];

export default async function Home() {
  await connection();
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": SITE_URL + "/#homepage",
      url: SITE_URL + "/",
      name: title,
      description,
      isPartOf: { "@id": SITE_URL + "/#website" },
      about: { "@id": SITE_URL + "/#organization" },
      mainEntity: {
        "@type": "ItemList",
        name: "Technology services",
        itemListElement: capabilities.map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: SITE_URL + "/technology/services/" + path,
        })),
      },
    }} />
    <MainHeader />
    <main className={s.home}>
      <Opening>
        <div className={s.logos}><StaffingLogos /></div>
        <StartingPoint />
        <InvoiceFlow />
        <Services />
      </Opening>
      <Systems />
      <Delivery />
      <Blueprints />
      <Fields page="home" />
      <Consulting />
      <Handover />
      <section className={s.tools}>
        <div className={s.wrap}>
          <h2>Plan an offshore team</h2>
          <Link href="/offshore-staffing/team-builder">Choose roles <ArrowUpRight /></Link>
          <Link href="/offshore-staffing/cost-calculator">Estimate costs <ArrowUpRight /></Link>
        </div>
      </section>
      <section className={s.block + " " + s.wrap}>
        <div className={s.label}>Perspectives</div>
        <div className={s.row}>
          <h2>FyerX insights</h2>
          <Link href="/blog">All articles <ArrowRight /></Link>
        </div>
        <Insights />
      </section>
      <section className={s.faq}>
        <div className={s.wrap + " " + s.split}>
          <h2>Questions before you start</h2>
          <div>{questions.map(([question, answer]) => <details key={question}>
            <summary>{question}<Plus /></summary><p>{answer}</p>
          </details>)}</div>
        </div>
      </section>
      <div className={s.contact}><TestimonialsCTA /></div>
    </main>
    <div className={s.footer}><SiteFooter variant="main" home /></div>
  </>;
}
