import Link from "next/link";
import {ArrowUpRight, Layers, Route} from "lucide-react";
import {roleDecisions} from "@/data/hiring-decisions";
import {staffingDecisions} from "@/data/staffing-decisions";
import type {Offering} from "@/data/offshore";
import type {HiringRole} from "@/lib/network/roles";
import {Readiness} from "./Readiness";
import s from "./BuyerGuide.module.css";

export function Comparison({heading,choices,href,label}:{
  heading:string;
  choices:[string,string,string,string];
  href:string;
  label:string;
}) {
  return <section className={s.compare}>
    <div className={s.layout}>
      <div>
        <h2>{heading}</h2>
        <Link href={href}>{label} <ArrowUpRight size={19}/></Link>
      </div>
      <div className={s.pair}>
        {[Layers,Route].map((Icon,i)=><article key={i}>
          <span><Icon size={30} aria-hidden/></span>
          <div><h3>{choices[2*i]}</h3><p>{choices[2*i+1]}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}

const calculator="/offshore-staffing/cost-calculator";
const builder="/offshore-staffing/team-builder";

export function BuyerGuide({page,role}:{page?:Offering;role?:HiringRole}) {
  if (!role) {
    const guide=page && staffingDecisions[page.path];
    if (!guide) return null;
    const budget=page?.path===builder || page?.city || page?.path==="/offshore-staffing";
    return <>
      <Comparison heading={guide.heading} choices={guide.choices}
        href={budget?calculator:builder} label={budget?"Estimate monthly staffing costs":"Plan your team in India"}/>
      <Readiness heading={guide.review} checks={guide.checks}/>
    </>;
  }

  const guide=roleDecisions[role.slug];
  if (!guide) return null;
  const us=page?.us;
  const heading=us ? "How do US teams work with "+role.title+" in India?"
    : page ? "Which tasks can offshore "+role.title+" own?" : guide.question;
  const choices:typeof guide.choices=page
    ? [us?"India to US handover":"Delivery team in India",us?guide.handover:guide.offshore,
      us?"US decision owner":"Your business lead",guide.owner]
    : guide.choices;
  const sap=role.slug==="sap-consultants";
  return <>
    <Comparison heading={heading} choices={choices}
      href={sap?"/talent/case-studies/sap-s4hana-transformation":"/network?role="+role.slug+"#directory"}
      label={sap?"Explore SAP S/4HANA staffing":"Compare "+role.specialty+" profiles"}/>
    <Readiness heading={us?"What should a US staffing quote cover for "+role.title+"?"
      :"How much does it cost to hire "+(page?"offshore ":"")+role.title+" in India?"}
      lead={guide.cost+" "+(us
        ? "For a monthly USD estimate, add the agreed shift premium to the hourly rate multiplied by billable hours."
        : page ? "Multiply planned hours by the quoted rate for each specialist, then add setup and support fees."
        : "For a permanent role, budget for annual compensation, employer costs and the one-time recruitment fee.")}
      checks={[
        "Separate essential "+role.skills[0]+" experience from skills the team can teach on the job.",
        guide.test,
        us?"Request a USD quote showing US overlap hours, on-call rates and the monthly cap."
          :page?"Compare monthly hours, shift costs and the lead’s review time across quotes."
          :"Compare the full cost of a permanent hire with a contract for the same delivery period."
      ]}
      href={calculator} label="Calculate your staffing budget"/>
  </>;
}
