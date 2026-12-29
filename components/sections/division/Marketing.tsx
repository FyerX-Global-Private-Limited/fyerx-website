"use client";

import { BrandLogo } from "@/components/ui/BrandLogo";
import { Demand } from "./Signals";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import s from "./division.module.css";

const briefs = [
  ["Launch a product", "Marketing Strategy & Consulting", "Give your first audience a reason to switch.", "Interview potential customers about what they use today. Test the strongest reason to change in a product page, a short product video and a launch campaign.", "Meeting requests from target accounts", "strategy-consulting/go-to-market-strategy"],
  ["Build a pipeline", "Demand & Lead Generation", "Find the accounts that fit.", "Define target companies with sales. Pair account-specific LinkedIn creative with a page that answers the buying committee’s objections and offers a technical conversation.", "Meetings accepted by sales", "demand-lead-generation/account-based-marketing"],
  ["Grow online sales", "Performance Marketing", "Find where buyers drop out.", "Trace the path from an ad to a completed order. Test page speed, product proof and checkout friction before increasing acquisition spend.", "Acquisition cost after cancellations", "performance-marketing/landing-page-optimisation"],
  ["Reposition a brand", "Branding & Design", "Make a complex offer easier to explain.", "Compare how buyers describe your product with the language on your website. Build a message hierarchy and carry it into your identity, sales deck and homepage.", "Qualified enquiries for the new offer", "brand-digital-experience/brand-strategy-identity"]
];

export function CampaignDesk() {
  const [active, set] = useState(0);
  const [label, , title, text, measure, path] = briefs[active];
  return <section className={s.wrap + " " + s.block}>
    <div className={s.eyebrow}>Campaign strategy</div>
    <h2>What’s the brief?</h2>
    <div className={s.tabs}>{briefs.map(([name],i) =>
      <button key={name} aria-pressed={i === active} onClick={() => set(i)}>{name}</button>)}</div>
    <div className={s.spread} key={label} aria-live="polite">
      <figure className={s.artwork}>
        <Image src={"/studio-"+active+".webp"} width={1152} height={768} alt={["Apricot headphones on a lilac plinth","Executive in conversation","Running shoe above its packaging","Printed brand guidelines and colour swatches"][active]} unoptimized />
        <figcaption>{["Product launch","Account strategy","E-commerce","Visual identity"][active]}</figcaption>
      </figure>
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
      <Demand visits={visits} leads={leads} qualified={qualified} fit={fit} />
    </div>
  </section>;
}

const audiences = [
  ["Operations","How much work does this remove?","Show the complete task, from the first upload to the exception queue.","Workflow walkthrough"],
  ["IT","Will it work with our stack?","Name the systems involved, the permissions required and what happens if an update fails.","Integration guide"],
  ["Finance","What does the first year cost?","Separate setup, training and support costs from the subscription. State the usage assumptions.","Cost comparison"]
];

export function Audience() {
  const [index,set] = useState(0);
  const [,question,answer,asset] = audiences[index];
  return <section className={s.audience}>
    <div className={s.wrap}>
      <div><div className={s.eyebrow}>B2B audience research</div>
        <h2>One purchase, three different questions</h2>
        <div className={s.tabs}>{audiences.map(([name],i)=>
          <button key={name} aria-pressed={index===i} onClick={()=>set(i)}>{name}</button>)}</div>
      </div>
      <article key={question} aria-live="polite"><h3>“{question}”</h3><p>{answer}</p><strong>{asset}</strong></article>
    </div>
  </section>;
}

export function Creative() {
  const [variant,set] = useState(0);
  return <section className={s.wrap+" "+s.editorial}>
    <div className={s.ad} key={variant} data-version={variant}>
      <Image src="/studio-0.webp" alt="" width={1152} height={768} unoptimized />
      <strong>{variant ? "Your commute, on mute." : "Meet the new headphones."}</strong>
    </div>
    <div><div className={s.eyebrow}>Creative testing</div>
      <h2>What makes a buyer stop scrolling?</h2>
      <p>Try two headlines for the same product. Keep the audience, offer and landing page fixed, then compare purchases per visit before choosing a winner.</p>
      <div className={s.tabs}>{["Product first","Benefit first"].map((name,i)=>
        <button key={name} aria-pressed={variant===i} onClick={()=>set(i)}>{name}</button>)}</div>
    </div>
  </section>;
}

export function Channels() {
  const [choice,set] = useState(0);
  const routes = [
    ["Create awareness","Short video and paid social","Open with the customer’s problem. Compare how many new visitors return to explore the product.","Product page revisits"],
    ["Capture demand","Search and landing pages","Match buying queries to a specific offer. Track which searches lead to a qualified conversation.","Cost per qualified enquiry"],
    ["Win repeat orders","Email and CRM","Use the typical reorder interval to time reminders. Compare repeat orders with a group that received no reminder.","Incremental repeat purchases"]
  ];
  const [,title,copy,metric] = routes[choice];
  return <section className={s.channels}><div className={s.wrap}>
    <div className={s.eyebrow}>Channel planning</div><h2>Where should the next rupee go?</h2>
    <div className={s.channelList}>{routes.map(([name],i)=>
      <button key={name} aria-pressed={choice===i} onClick={()=>set(i)}>{name}<ArrowUpRight /></button>)}</div>
    <article key={choice}><div>
      <div style={{display:"flex",gap:14,marginBottom:16}}>
        {[["YouTube","Meta Ads","LinkedIn"],["Google Ads","Google Analytics"],["HubSpot","Salesforce"]][choice].map(channel=>
          <span key={channel} title={channel} role="img" aria-label={channel}><BrandLogo label={channel} size={34}/></span>)}
      </div>
      <h3>{title}</h3></div><p>{copy}</p><b>{metric}</b></article>
  </div></section>;
}

export function Revenue() {
  const [wins,set] = useState(4);
  return <section className={s.wrap+" "+s.editorial}>
    <div><div className={s.eyebrow}>Sales feedback</div><h2>What did it cost to win a customer?</h2>
      <p>Follow a ₹1,20,000 campaign through to closed deals. Move the slider to see how the sales team’s close rate changes the cost per customer.</p>
      <label className={s.wins}>{wins} of 20 sales opportunities won
        <input type="range" min="1" max="20" value={wins} onChange={e=>set(+e.target.value)} /></label>
    </div>
    <div className={s.receipt} aria-live="polite">
      <small>Campaign spend per new customer</small>
      <strong key={wins}>₹{Math.round(120000/wins).toLocaleString("en-IN")}</strong>
      <div>{Array.from({length:20},(_,i)=><i key={i} data-won={i<wins} />)}</div>
      <b>{wins*5}% close rate</b>
    </div>
  </section>;
}
