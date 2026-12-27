"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import s from "./division.module.css";

const briefs = [
  ["Launch a product", "Marketing Strategy & Consulting", "Give your first audience a reason to switch.", "Interview potential customers about what they use today. Test the strongest reason to change in a product page, a short demo and a launch campaign.", "Demo requests from target accounts", "strategy-consulting/go-to-market-strategy"],
  ["Build a pipeline", "Demand & Lead Generation", "Find the accounts that fit.", "Define target companies with sales. Pair account-specific LinkedIn creative with a page that answers the buying committee’s objections and offers a technical conversation.", "Meetings accepted by sales", "demand-lead-generation/account-based-marketing"],
  ["Grow online sales", "Performance Marketing", "Find where buyers drop out.", "Trace the path from an ad to a completed order. Test page speed, product proof and checkout friction before increasing acquisition spend.", "Acquisition cost after cancellations", "performance-marketing/landing-page-optimisation"],
  ["Reposition a brand", "Branding & Design", "Make a complex offer easier to explain.", "Compare how buyers describe your product with the language on your website. Build a message hierarchy and carry it into your identity, sales deck and homepage.", "Qualified enquiries for the new offer", "brand-digital-experience/brand-strategy-identity"]
];

export function CampaignDesk() {
  const [active, set] = useState(0);
  const [label, image, title, text, measure, path] = briefs[active];
  return <section className={s.wrap + " " + s.block}>
    <div className={s.eyebrow}>Campaign strategy</div>
    <h2>What’s the brief?</h2>
    <div className={s.tabs}>{briefs.map(([name],i) =>
      <button key={name} aria-pressed={i === active} onClick={() => set(i)}>{name}</button>)}</div>
    <div className={s.spread} key={label} aria-live="polite">
      <Image src={"/marketingpageimages/" + image + ".webp"} width={1200} height={645} alt="" />
      <div><h3>{title}</h3><p>{text}</p><small>Measure</small><strong>{measure}</strong>
        <a className={s.more} href={"/marketing/services/" + path}>Explore this service <ArrowUpRight /></a>
      </div>
    </div>
  </section>;
}

export function Pipeline() {
  const [visits, setVisits] = useState(5000);
  const [rate, setRate] = useState(4);
  const [fit, setFit] = useState(30);
  const leads = visits * rate / 100;
  const qualified = leads * fit / 100;
  return <section className={s.calc}>
    <div className={s.wrap}>
      <div>
        <div className={s.eyebrow}>Interactive campaign planner</div>
        <h2>How much traffic turns into qualified demand?</h2>
        <p>Adjust the assumptions to model a month of enquiries. Use your own conversion rates for planning.</p>
        <label>Website visits <b>{visits.toLocaleString("en-IN")}</b><input type="range" min="1000" max="50000" step="500" value={visits} onChange={e => setVisits(+e.target.value)} /></label>
        <label>Visitors who enquire <b>{rate}%</b><input type="range" min="1" max="20" value={rate} onChange={e => setRate(+e.target.value)} /></label>
        <label>Enquiries that qualify <b>{fit}%</b><input type="range" min="0" max="100" step="5" value={fit} onChange={e => setFit(+e.target.value)} /></label>
      </div>
      <div className={s.result} aria-live="polite">
        <small>Estimated qualified leads</small><output>{Math.round(qualified).toLocaleString("en-IN")}</output>
        <p>from {leads.toLocaleString("en-IN")} enquiries per month</p>
        <div aria-hidden="true"><i style={{width: fit + "%"}} /></div>
        <span>{fit}% of enquiries meet your criteria</span>
      </div>
    </div>
  </section>;
}
