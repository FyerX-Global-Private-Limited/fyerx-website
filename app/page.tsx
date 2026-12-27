import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpenText } from "lucide-react";
import MainHeader from "@/components/layout/main/Header";
import SiteFooter from "@/components/layout/shared/SiteFooter";
import { connection } from "next/server";
import { blogCards } from "@/lib/editorial/store";
import { insightTopics } from "@/data/blog-topics";
import TestimonialsCTA from "@/components/sections/main/TestimonialsCTA";
import { StaffingLogos } from "./(main)/network/Showcase";
import { metadataForPath } from "@/lib/seo";
import { Hero, Projects, Consulting } from "./HomeStudio";
import s from "./home.module.css";

const homepageMetadata = metadataForPath("/");
const title = "AI & Enterprise IT Services | Technology Consulting | FyerX";
const description = "FyerX builds AI workflows, integrates ServiceNow, SAP and Salesforce, and connects global teams with technology consultants in India.";

export const metadata: Metadata = {
  ...homepageMetadata,
  title: { absolute: title },
  description,
  openGraph: { ...homepageMetadata.openGraph, title, description, images: ["/fx-consultants.webp"] },
  twitter: { ...homepageMetadata.twitter, title, description, images: ["/fx-consultants.webp"] },
  verification: {
    ...homepageMetadata.verification,
    other: {
      ...homepageMetadata.verification?.other,
      "msvalidate.01": "355E214250583797E5A4AF248FB4698B",
    },
  },
};

async function Insights() {
  await connection();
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

export default function Home() {
  return (
    <>
      <MainHeader />
      <main className={s.home}>
        <Hero />
        <div className={s.logos}><StaffingLogos /></div>
        <Projects />
        <Consulting />
        <div className={s.insights}>
          <div className={s.wrap}>
            <div className={s.row}>
              <h2><BookOpenText aria-hidden="true" /> FyerX insights</h2>
              <Link href="/blog">All articles <ArrowUpRight /></Link>
            </div>
            <Insights />
          </div>
        </div>
        <div className={s.contact}><TestimonialsCTA /></div>
      </main>
      <div className={s.footer}><SiteFooter variant="main" home /></div>
    </>
  );
}
