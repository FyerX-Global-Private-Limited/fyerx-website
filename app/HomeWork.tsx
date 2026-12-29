"use client";

import Image from "next/image";
import Link from "next/link";
import {useState} from "react";
import {ArrowUpRight, FileCheck2, ShieldCheck, Building2, Fingerprint, ArrowRight, FileSearch, Server} from "lucide-react";
import {BrandLogo} from "@/components/ui/BrandLogo";
import s from "./HomeWork.module.css";

const invoices = [
  {label:"Short delivery", received:96, billed:100, action:"Check the delivery", note:"The supplier billed for 100 units. The warehouse recorded 96. Finance can ask the warehouse to confirm the missing four before paying."},
  {label:"Extra charge", received:100, billed:104, action:"Ask for a correction", note:"The delivery matches the order, but the supplier charged for four extra units. The buyer can request a corrected invoice."},
  {label:"Full match", received:100, billed:100, action:"Ready for approval", note:"All three quantities agree. The invoice goes to the authorised approver with the order and receipt attached."}
];

export function InvoiceMatch() {
  const [index,select]=useState(0);
  const {received,billed,action,note}=invoices[index];
  const delta=billed-received;
  return <section className={s.finance}>
    <div className={s.frame}>
      <div className={s.copy}>
        <small>Accounts payable automation</small>
        <h2>Would you pay <em>this invoice?</em></h2>
        <p>AI reads the supplier’s invoice. We connect it to the purchase order and goods receipt in SAP so finance can check all three before payment.</p>
        <div className={s.options}>{invoices.map(({label},i)=>
          <button key={label} aria-pressed={i===index} onClick={()=>select(i)}>{label}</button>)}</div>
        <div className={s.note} key={action} aria-live="polite"><h3>{action}</h3><p>{note}</p></div>
        <Link href="/technology/services/enterprise-platforms/sap">SAP consulting services <ArrowUpRight/></Link>
      </div>
      <div className={s.paper}>
        <div className={s.receipt} key={index}>
          <div className={s.line}><BrandLogo label="SAP" size={48}/><b>Three-way match</b></div>
          <div className={s.amount}><span>Invoice total</span><strong>₹{(billed*1250).toLocaleString("en-IN")}</strong><span>{billed} units × ₹1,250</span></div>
          {["Purchase order","Goods receipt","Invoice"].map((name,i)=><div className={s.record} key={name}>
            <div className={s.line}>{name}<b>{[100,received,billed][i]} units</b></div>
            <div><i style={{width:([100,received,billed][i]/104*100)+"%",animationDelay:i*.14+"s"}}/></div>
          </div>)}
          <div className={s.stamp} data-ok={!delta}>{delta?<FileSearch/>:<FileCheck2/>}{delta?"₹"+(delta*1250).toLocaleString("en-IN")+" to review":"Quantities match"}</div>
        </div>
      </div>
    </div>
  </section>;
}

export function VendorRisk() {
  const [access,change]=useState(true);
  const lane=access ? ["Vendor request","Employee data access","Security assessment","Procurement decision"]
    : ["Vendor request","Office supplies","Standard checks","Procurement decision"];
  return <section className={s.risk}>
    <div className={s.frame}>
      <div className={s.copy}>
        <small>ServiceNow consulting & implementation</small>
        <h2>Which suppliers need a <em>security review?</em></h2>
        <p>Your payroll provider handles employee records. Your stationery supplier delivers paper. Sending both the same questionnaire slows down purchasing.</p>
        <p>We configure ServiceNow Third-Party Risk Management (TPRM) to route each request using your risk criteria and keep the evidence with the approval.</p>
        <Link href="/technology/services/enterprise-platforms/servicenow">Explore ServiceNow implementation <ArrowUpRight/></Link>
      </div>
      <div className={s.route}>
        <div className={s.line}><BrandLogo label="ServiceNow" size={38}/><b>Vendor onboarding</b></div>
        <div className={s.options}>{["Payroll provider","Stationery supplier"].map((name,i)=>
          <button key={name} aria-pressed={access===(i===0)} onClick={()=>change(i===0)}>{name}</button>)}</div>
        <ol key={lane[1]} aria-live="polite">{[Building2,Fingerprint,ShieldCheck,FileCheck2].map((Icon,i)=>
          <li key={lane[i]} style={{animationDelay:i*.13+"s"}}><span><Icon/></span>{lane[i]}</li>)}</ol>
      </div>
    </div>
  </section>;
}

const traffic = [
  ["Before migration","The current app still serves every customer. We replay recent orders in the cloud and compare the totals."],
  ["First release","A small group uses the new service. If payment errors rise, the team can send that traffic back to the original app."],
  ["After cutover","The cloud service takes all new orders. We reconcile the final transactions before retiring the old environment."]
];

export function CloudMove() {
  const [step,setStep]=useState(1);
  const share=[0,10,100][step];
  return <section className={s.cloud}>
    <div className={s.frame}>
      <div className={s.copy}>
        <small>Cloud migration services</small>
        <h2>Move checkout to the cloud <em>in stages.</em></h2>
        <p>What happens to orders already in progress? Our engineers test the handover between your current application and its replacement before moving customers across.</p>
        <Link href="/technology/case-studies/cloud-migration-with-release-discipline">Read the cloud migration case study <ArrowUpRight/></Link>
      </div>
      <div className={s.traffic}>
        <div className={s.line}><Server/> <b>Checkout traffic</b></div>
        <div className={s.meter}><div style={{width:(100-share)+"%"}}/></div>
        <div className={s.line}><div>Current app<strong>{100-share}%</strong></div><div>Cloud app<strong>{share}%</strong></div></div>
        <div className={s.options}>{traffic.map(([title],i)=><button key={title} onClick={()=>setStep(i)} aria-pressed={step===i}>{title}</button>)}</div>
        <p key={step} aria-live="polite">{traffic[step][1]}</p>
      </div>
    </div>
  </section>;
}

const models=[
  {name:"Permanent hiring",heading:"A ServiceNow lead for your own team",copy:"Your next hire will own the platform after the implementation partner leaves. We ask candidates to walk through an upgrade they led, the customisations they removed and what they kept.",image:"enterprise-strategy",term:"Direct hire",tool:"ServiceNow",path:"permanent-recruitment"},
  {name:"Contract staffing",heading:"An SAP specialist for cutover weekend",copy:"You need someone who can reconcile opening balances and handle posting errors before the first shift. We check the SAP modules they used, their cutover experience and weekend availability.",image:"offshore/33",term:"Fixed assignment",tool:"SAP",path:"contract-staffing"},
  {name:"Contract to hire",heading:"A data engineer who could stay on",copy:"Start with a paid assignment to repair a failing Snowflake pipeline. Agree up front how you’ll assess the fix, when to review the contract and what a permanent offer would involve.",image:"offshore/35",term:"Conversion review",tool:"Snowflake",path:"contract-to-hire"}
];

export function Hiring() {
  const [index,choose]=useState(0);
  const role=models[index];
  return <section className={s.hiring} id="consulting" data-model={index}>
    <div className={s.inner}>
      <small>IT staffing and recruitment</small>
      <h2>Hire IT consultants <em>in India.</em></h2>
      <div className={s.options}>{models.map(({name},i)=><button key={name} aria-pressed={index===i} onClick={()=>choose(i)}>{name}</button>)}</div>
      <div className={s.feature} key={role.name}>
        <div className={s.photo}>
          <Image src={"/"+role.image+".webp"} alt="" fill unoptimized sizes="(max-width:800px) 90vw, 46vw"/>
          <div><BrandLogo label={role.tool} size={44}/><b>{role.tool}</b><span>{role.term}</span></div>
        </div>
        <div className={s.copy} aria-live="polite">
          <h3>{role.heading}</h3><p>{role.copy}</p>
          <Link href={"/offshore-staffing/"+role.path}>{role.name} in India <ArrowRight/></Link>
        </div>
      </div>
    </div>
  </section>;
}

const teams=[
  ["Data engineering","Snowflake","data-engineers","The sales report needs to be ready before New York opens. Who investigates a failed overnight load?"],
  ["Cloud and DevOps","AWS","devops-engineers","A deployment fails during the US working day. Who can roll it back and brief the next shift?"],
  ["Salesforce","Salesforce","salesforce-developers","Two teams update the same account. How should the integration handle competing changes?"],
  ["Generative AI","PyTorch","generative-ai-engineers","A policy changes overnight. How do you check that the assistant has stopped quoting the old version?"]
];

export function Specialists(){
  return <section className={s.specialists}>
    <div className={s.frame}>
      <div className={s.copy}>
        <small>Offshore IT staffing</small>
        <h2>Who do you need <em>on the team?</em></h2>
        <p>Our Bengaluru recruiters work with companies in India, the US, the UK and Europe. We use questions from your project to screen specialists, then confirm notice periods and working hours.</p>
        <Link href="/network">Browse the talent network <ArrowUpRight/></Link>
      </div>
      <div className={s.list}>{teams.map(([name,tool,slug,question],i)=>
        <details key={name} open={i===0}>
          <summary><BrandLogo label={tool} size={40} badge/>{name}<ArrowRight/></summary>
          <div><p>{question}</p><Link href={"/hire/"+slug}>Hiring guide <ArrowUpRight/></Link></div>
        </details>)}</div>
    </div>
  </section>;
}
