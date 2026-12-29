import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, Layers3, ScanLine } from "lucide-react";
import type { Offering } from "@/data/offshore";
import type { HiringRole } from "@/lib/network/roles";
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
  const focus = role?.skills.slice(0,3) ?? ["Scope","Screening","Start date"];
  const target = page?.tool ? "#planner" : role ? "#role-brief" : "/contact?form=talent";
  const destination = role ? "/network?role="+role.slug+"#directory" : "/network#directory";
  return <div className={h.hero} data-scene={scene}>
    <div className={h.frame}>
      <div className={h.copy}>
        {crumbs && <nav aria-label="Breadcrumb">{crumbs.map(([name,url])=>
          <Link key={url} href={url}>{name}</Link>)}</nav>}
        <div className={h.label}>{page?.tool ? "Hiring tools" : page ? "Offshore hiring" : "FyerX hiring guide"}</div>
        <h1>{title} <em>{page?.accent ?? "in India"}</em></h1>
        <p>{page?.description ?? role?.brief}</p>
        <div className={h.actions}>
          <Link href={target}>{page?.tool ? "Open the planner" : role ? "Build a role brief" : "Discuss your hiring plan"} <ArrowRight size={18}/></Link>
          <Link href={page?.tool ? "/offshore-staffing" : destination}>
            {page?.tool ? "Compare staffing options" : "View profiles in Network"} <ArrowUpRight size={16}/>
          </Link>
        </div>
      </div>
      <div className={h.art} aria-hidden="true">
        <div className={h.crop}>
          <Image priority unoptimized src={image} alt="" width={768} height={768}/>
        </div>
        {scene==="folio" && <div className={h.stack}>
          {focus.map(skill=><span key={skill}><Layers3 size={16}/>{skill}</span>)}
        </div>}
        {scene==="studio" && <>
          <div className={h.scan}/>
          <div className={h.console}><ScanLine size={24}/> {focus[0]}
            <div>{[6,14,24,10,28,19,32,10,16,29,12,22,7].map((height,i)=>
              <i key={i} style={{height,animationDelay:-i*.12+"s"}}/>)}</div>
          </div>
        </>}
        {scene==="arch" && <svg className={h.ribbon} viewBox="0 0 500 200">
          {[0,1,2,3,4,5,6].map(i=><path key={i} d={`M-20 ${60+i*8} C135 260 315 ${15+i*22} 530 ${115-i*9}`}/>)}
        </svg>}
        {scene==="horizon" && <div className={h.route}>
          <Globe2/> {page?.city ?? (page?.us || page?.path.startsWith("/us/") ? "US team" : "Your team")} <span/> India
        </div>}
      </div>
    </div>
  </div>;
}
