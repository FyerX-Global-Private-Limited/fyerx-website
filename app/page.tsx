import { Routing } from "./Routing";
import { Engineering } from "@/components/sections/division/Engineering";
import { Fields } from "@/components/sections/division/Signals";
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
import { Opening, BlueprintLibrary, StartingPoint, Systems, Handover } from "./HomeStudio";
import { InvoiceMatch, VendorRisk, Hiring, Specialists } from "./HomeWork";
import { TECHNOLOGY_CASE_STUDIES } from "@/data/technology-case-studies";
import s from "./home.module.css";

const homepageMetadata = metadataForPath("/");
const title = "Enterprise AI Consulting & IT Services in India | FyerX";
const description = "FyerX builds enterprise AI applications, implements ServiceNow and connects SAP and Salesforce. Hire IT consultants or an offshore development team in India.";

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
  { name: "Generative AI development", Icon: BrainCircuit, color: "#693cea", path: "data-ai/ai-enablement",
    body: "We build internal search tools that show employees the policy behind an answer and flag gaps for a colleague to review." },
  { name: "Enterprise application integration", Icon: Workflow, color: "#d74219", path: "enterprise-platforms/enterprise-automation-integration",
    body: "We connect sales, billing and support systems so a customer address only needs to change once." },
  { name: "Data engineering", Icon: Database, color: "#08757e", path: "data-ai/data-engineering-platforms",
    body: "When two dashboards disagree, we trace each number to the source and fix the way late orders and returns are counted." },
  { name: "Application modernisation", Icon: Boxes, color: "#be245e", path: "digital-transformation/application-modernisation",
    body: "We move one part of a legacy application at a time, checking that orders, balances and customer records still agree." },
  { name: "Cloud platforms", Icon: CloudCog, color: "#2559ce", path: "cloud-devops/platform-engineering",
    body: "We set up cloud environments that show teams which services they run, what they cost and when capacity is running low." },
  { name: "DevOps and reliability", Icon: Route, color: "#99580c", path: "cloud-devops/devops-ci-cd",
    body: "We automate release tests and give engineers a way to trace an incident to a specific change and roll it back." }
];

function Services() {
  return <section className={s.wrap + " " + s.block} id="services">
    <div className={s.label}>Technology services</div>
    <div className={s.split}>
      <h2>IT consulting and engineering services</h2>
      <div>
        <p>A customer updates their address in Salesforce. The next shipment still goes to the old one. Our engineers trace where the change stopped and connect the systems that need it.</p>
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
    <div className={s.label}>Technology case studies</div>
    <BlueprintLibrary items={TECHNOLOGY_CASE_STUDIES.map(({ title, slug, outputs, summary }, index) => ({
      title, slug, outputs, question: programmes[index] || summary,
    }))} />
  </section>;
}

const questions = [
  ["Can FyerX work with an existing ServiceNow instance?", "Yes. We start with a request that regularly gets stuck. We check the assignment rules, approvals and integrations in your instance, then test the change with the people who handle those requests."],
  ["Can I hire a data engineering team in India?", "Yes. Tell us which data sources you use, when reports need to refresh and who handles failed loads. We use that information to identify the engineers you need and agree on support hours."],
  ["Can we start with just one process?", "Yes. Send us a few anonymised requests that went to the wrong team. We’ll trace why they were misrouted and test a fix against cases your service desk has already closed."],
  ["How do you evaluate an AI system before release?", "We compare the proposed workflow with your current process using a separate set of past cases. We review incorrect answers, missed escalations, time saved and cost per task with the business owner before agreeing on a release threshold."],
  ["Can we keep our current ERP and CRM?", "Yes. We first review the APIs, event feeds and permissions available in your existing systems. Where an integration is limited, we agree which steps can run automatically and where an operator needs to intervene."],
  ["Who controls access to enterprise data?", "Your system owners define permitted sources, roles and actions. During design we document what the model receives, what appears in logs and how to revoke access. Sensitive actions can require a separate approval."],
  ["Should we commission a project or hire a consultant?", "If you already have a technical lead and a backlog, hire a consultant to fill the gap. If you need someone to take a project from design through release, ask us for a project plan and a quote."],
  ["What determines the cost of an offshore team?", "Start with the hours you need each month and the rate for each role. Ask whether the quote includes equipment, onboarding, overnight coverage and time from a technical lead."]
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
        <Services />
      </Opening>
      <Systems />
      <Engineering page="home" />
      <VendorRisk />
      <InvoiceMatch />
      <Routing />
      <Routing cloud />
      <Blueprints />
      <Fields page="home" />
      <Hiring />
      <Specialists />
      <Handover />
      <section className={s.tools}>
        <div className={s.wrap}>
          <h2>Budget for an offshore IT team</h2>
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
          <h2>IT consulting and staffing FAQs</h2>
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
