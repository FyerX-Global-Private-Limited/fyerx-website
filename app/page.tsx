import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpenText } from "lucide-react";
import MainHeader from "@/components/layout/main/Header";
import SiteFooter from "@/components/layout/shared/SiteFooter";
import LatestBlogs from "@/components/sections/LatestBlogs";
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
            <LatestBlogs topic="technology" />
            <LatestBlogs topic="talent" />
          </div>
        </div>
        <div className={s.contact}><TestimonialsCTA /></div>
      </main>
      <div className={s.footer}><SiteFooter variant="main" home /></div>
    </>
  );
}
