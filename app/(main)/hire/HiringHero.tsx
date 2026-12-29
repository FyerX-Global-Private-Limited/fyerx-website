import { BrandLogo } from "@/components/ui/BrandLogo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ClipboardCheck, MessagesSquare, Layers3 } from "lucide-react";
import type { Offering } from "@/data/offshore";
import type { HiringRole } from "@/lib/network/roles";
import {Spotlight} from "../network/Spotlight";
import {Overlap} from "./Overlap";
import h from "./HiringHero.module.css";

type Props = {
  image: string;
  role?: HiringRole;
  page?: Offering;
  crumbs?: string[][];
};

function direction(role?: HiringRole, page?: Offering) {
  if (page?.city || page?.path === "/us/offshore-it-staffing") return "horizon";
  if (!role) return page?.tool ? "studio" : ["arch","folio","studio"][ (page?.image ?? 0) % 3 ];
  const family = /sap|servicenow|workday|oracle|salesforce/.test(role.slug) ? 0
    : /data|learning|nlp|generative/.test(role.slug) ? 1 : 2;
  // A role has a different composition on its India, offshore and US pages.
  return ["folio","studio","arch","horizon"][(family + (page?.us ? 2 : page ? 1 : 0)) % 4];
}

export function HiringHero({image,role,page,crumbs}:Props) {
  const scene = direction(role,page);
  const title = page?.title ?? "Hire " + role?.title.replace(/(^| )([a-z])/g, letter=>letter.toUpperCase());
  const focus = role?.skills.slice(0,4) ?? ["Project scope","Budget","Working hours"];
  const notes = page?.tool==="cost-calculator" ? [
    ["Hourly cost","Multiply each specialist’s hourly rate by their planned hours."],
    ["One-time costs","Add equipment, onboarding and access setup to the first month."],
    ["Budget check","Compare the first month with the recurring monthly cost."]
  ] : role ? [
    ["Assignment",role.project],
    ["Interview question",role.question],
    ["Evidence to look for",role.evidence]
  ] : [
    ["Assignment",page?.scenario ?? "Choose the roles and hours your first release needs."],
    ["Planning question",page?.question ?? "How much of the team’s time needs to overlap with yours?"],
    ["Next step",page?.action ?? "Compare the total cost of each team before setting a start date."]
  ];
  const target = page?.tool ? "#planner" : role ? "#role-brief" : "/contact?form=talent";
  const destination = role ? "/network?role="+role.slug : "/network#directory";
  return <div className={h.hero} data-scene={scene}>
    <div className={h.frame}>
      <div className={h.copy}>
        {crumbs && <nav aria-label="Breadcrumb">{crumbs.map(([name,url])=>
          <Link key={url} href={url}>{name}</Link>)}</nav>}
        <div className={h.label}><BrandLogo label={role?.specialty} size={38} gap={6} badge/>{page?.tool ? "Hiring tools" : page ? "Offshore hiring" : "FyerX hiring guide"}</div>
        <h1>{title} <em>{page?.accent ?? "in India"}</em></h1>
        <p>{page?.description ?? role?.brief}</p>
        <div className={h.actions}>
          <Link href={target}>{page?.tool ? "Open the planner" : role ? "Build a role brief" : "Discuss your hiring plan"} <ArrowRight size={18}/></Link>
          <Link href={page?.tool ? "/offshore-staffing" : destination}>
            {page?.tool ? "Compare staffing options" : "View profiles in Network"} <ArrowUpRight size={16}/>
          </Link>
        </div>
      </div>
      <div className={h.art}>
        <div className={h.crop}>
          <Image priority unoptimized src={image} alt="" width={768} height={768}/>
        </div>
        {scene==="horizon" ? <>
          <svg className={h.flight} viewBox="0 0 520 180" aria-hidden="true">
            <path d="M16 150Q248 -86 500 150" />
            <path d="M16 150Q248 -86 500 150" pathLength="100"/>
          </svg>
          <Overlap zone={page?.zone}/>
        </> : <>
          {scene==="studio" && <svg className={h.signal} viewBox="0 0 560 260" aria-hidden="true">
            {Array.from({length:23},(_,i)=><path key={i}
              d={`M-40 ${95+i*4} C115 ${300-i*6} 300 ${-160+i*14} 620 ${115+i*4}`}
              style={{animationDelay:-i*.13+"s"}}/>)}
          </svg>}
          {scene==="arch" && <svg className={h.fan} aria-hidden="true" viewBox="0 0 500 510">
            {Array.from({length:12},(_,i)=>
              <path key={i} style={{animationDelay:-i*.32+"s"}} pathLength="100"
                d={`M${12+i*5} 510V248a${238-i*5} ${238-i*5} 0 0 1 ${476-i*10} 0v262`}/>)}
          </svg>}
          {scene==="folio" && <div className={h.sheets} aria-hidden="true"><i/><i/></div>}
          <div className={h.caption}>
            <Spotlight label={role ? (scene==="studio"?"Interview prep":scene==="folio"?"Role brief":"Project focus") : "Hiring plan"}>
              {notes.map(([topic,body],i)=>{
                const Icon = [ClipboardCheck,MessagesSquare,Layers3][i];
                return <div key={topic} className={h.note}>
                  <span><Icon size={16}/>{topic}</span>
                  <strong>{body}</strong>
                </div>;
              })}
            </Spotlight>
          </div>
        </>}
      </div>
    </div>
    {role && <div className={h.rail}>
      <div><b>Explore skills</b>
        {focus.map(skill=><Link key={skill} href={"/network?q="+encodeURIComponent(skill)}><BrandLogo label={skill} size={23} gap={1} badge/>{skill}<ArrowUpRight size={16}/></Link>)}
      </div>
    </div>}
  </div>;
}
