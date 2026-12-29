import { BrandLogo } from "@/components/ui/BrandLogo";
import Link from "next/link";
import { headers } from "next/headers";
import { ArrowUpRight, ArrowRight, Plus, MessagesSquare, Route, CalendarCheck } from "lucide-react";
import type { ReactNode } from "react";
import { metadataForPath } from "@/lib/seo";
import { serviceDirectory, type ServiceDivision } from "@/lib/service-directory";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/data/seo-metadata";
import { ContactEnquiryForm } from "@/components/sections/contact/ContactEnquiryForm";
import LatestBlogs from "@/components/sections/LatestBlogs";
import s from "./division.module.css";

export async function divisionMetadata(division: ServiceDivision) {
  const metadata = metadataForPath("/" + division);
  const host = (await headers()).get("host")?.split(":")[0].toLowerCase();
  if (host?.endsWith(".hostingersite.com")) metadata.robots = { index: false, follow: false };
  return metadata;
}

export function Actions({ primary, secondary, href }: { primary: string; secondary: string; href: string }) {
  return <div className={s.actions}>
    <a href="#contact">{primary} <ArrowRight /></a>
    <Link href={href}>{secondary} <ArrowUpRight /></Link>
  </div>;
}

export function Directory({ division, title }: { division: ServiceDivision; title: string }) {
  const links = serviceDirectory.filter(service => service.division === division);
  const groups = Array.from(new Set(links.map(service => service.category)));
  return <section className={s.directory} id="services">
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "ItemList", name: title,
      itemListElement: links.map(({ label, path }, i) => ({
        "@type": "ListItem", position: i + 1, name: label, url: SITE_URL + path,
      })),
    }} />
    <div className={s.wrap}>
      <div className={s.eyebrow}>Service directory</div>
      <h2>{title}</h2>
      <div className={s.directoryGrid}>
        {groups.map(group => <div key={group}><h3>{group}</h3>
          {links.filter(service => service.category === group).map(service =>
            <Link key={service.path} href={service.path}><BrandLogo label={service.label} size={24} gap={6} badge/>{service.label}<ArrowUpRight /></Link>)}
        </div>)}
      </div>
    </div>
  </section>;
}

type EndProps = {
  division: ServiceDivision;
  questions: ReadonlyArray<{ q: string; a: string }>;
  heading: string;
  brief: string;
  children?: ReactNode;
};

export function Closing({ division, questions, heading, brief, children }: EndProps) {
  return <>
    <div className={s.blog}><LatestBlogs topic={division} /></div>
    <section id="faqs" className={s.wrap + " " + s.faq}>
      <div><div className={s.eyebrow}>Frequently asked questions</div><h2>{heading}</h2></div>
      <div>{questions.map(({q,a}) => <details key={q}>
        <summary>{q}<Plus /></summary><p>{a}</p>
      </details>)}</div>
    </section>
    <section id="contact" className={s.contact}>
      <div className={s.wrap}>
        <div>
          <div className={s.eyebrow}>Contact FyerX {division}</div>
          <h2>{brief}</h2>
          {children}
          <div className={s.next}>
            <b>After your enquiry</b>
            <div><MessagesSquare />{division==="talent"?"Review the role and start date":division==="technology"?"Map the systems involved":"Review the audience and offer"}</div>
            <div><Route />{division==="talent"?"Confirm sourcing and screening criteria":division==="technology"?"Identify dependencies and delivery risks":"Agree on channels and success measures"}</div>
            <div><CalendarCheck />Agree on a first working session</div>
          </div>
        </div>
        <div className={s.form}>
          <ContactEnquiryForm formKey={division} title={"Talk to FyerX " + division[0].toUpperCase() + division.slice(1)}
            submitLabel="Send enquiry" className="flex min-w-0 flex-col gap-3"
            nameGridClassName="grid grid-cols-1 gap-3 sm:grid-cols-2" />
        </div>
      </div>
    </section>
  </>;
}
