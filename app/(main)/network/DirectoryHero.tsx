import { BrandLogo } from "@/components/ui/BrandLogo";
import {Spotlight} from "./Spotlight";
import Link from "next/link";
import { ArrowRight, MapPin, Search, UsersRound, CalendarRange, Layers3, ArrowUpRight, Clock3 } from "lucide-react";
import { type Filters, type Profile } from "@/lib/network/store";
import { findRole } from "@/lib/network/roles";
import { Portrait } from "./Cards";
import { Suggestions } from "./Suggestions";
import s from "./network.module.css";
import h from "./DirectoryHero.module.css";

type Props = { filters:Filters; profiles:Profile[]; total:number; examples:boolean };

export function DirectoryHero({filters,profiles,total,examples}:Props) {
  const role = filters.role && findRole(filters.role);
  const term = filters.q || (role && role.specialty);
  const mode = filters.city ? "local" : filters.availability || filters.years ? "timing" : term ? "skills" : "browse";
  const prompt = filters.availability === "Immediate" ? "Immediate start" :
    filters.availability === "Ask FyerX" ? "Start date to confirm" : filters.availability;
  const search = <div className={s.search}><Search aria-hidden="true"/>
    <Suggestions form="filter" initial={filters.q}/>
    <button form="filter" className={s.primary}>Search <ArrowRight size={17}/></button>
  </div>;

  const heading = filters.city ? <>Talent in <em>{filters.city}</em></> : prompt ||
    (filters.years ? <>{filters.years}+ years of <em>experience</em></> : term ? <>{term} <em>profiles</em></> : <>Find your next <em>teammate</em> in India.</>);
  const Icon = {local:MapPin,timing:CalendarRange,skills:Layers3,browse:UsersRound}[mode];
  const description = {
    local:"Compare specialists in your city. Check their projects and notice periods before you agree on days in the office.",
    timing:"Compare experience and notice periods side by side. FyerX confirms the joining date with each specialist.",
    skills:"See what people built, which tools they used and how long they’ve worked in the field. Shortlist the people you’d like to meet.",
    browse:"Explore the work behind each profile. Search by skill, compare experience and ask FyerX for an introduction."
  };
  const people = profiles.slice(0,6);
  const title = (p:Profile)=>findRole(p.role)?.specialty || p.skills.split(",")[0];
  const href = (p:Profile)=>"#profile-"+encodeURIComponent(p.id);
  const label = mode==="skills" ? "Project spotlight" : "Local experience";
  return <header className={h.hero} data-view={mode}>
    <div className={h.inner}>
      <div className={h.intro}>
        <Link href="/network"><Icon size={18}/> FyerX Talent Network</Link>
        <h1>{heading}</h1>
        <p>{description[mode]}</p>
        {search}
        <div className={h.actions}>
          <a href="#directory">{total ? "View "+total+(total===1?" profile":" profiles") : "Change filters"} ↓</a>
          {mode==="browse" ? ["SAP","ServiceNow","Python","React"].map(skill=>
            <Link key={skill} href={"/network?q="+skill}><BrandLogo label={skill} size={19} gap={4}/>{skill}</Link>) : <Link href="/network">Clear filters</Link>}
        </div>
      </div>
      {!people.length ? <div className={h.empty}><Search/>No profiles match these filters.<Link href="/network">Search all specialties ↗</Link></div>
      : mode==="browse" ? <div className={h.gallery}>
        {people.map(p=><a key={p.id} href={href(p)}>
          <div className={h.face}><Portrait profile={p}/></div>
          <strong>{title(p)}</strong><small>{p.years} yrs · {p.city}</small>
        </a>)}
      </div> : mode==="skills" ? <div className={h.deck}>
        <div className={h.paper}><Spotlight label={label}>
          {people.map(p=><div key={p.id} className={h.project}>
            <div className={h.identity}>
              <div className={h.face}><Portrait profile={p}/></div>
              <div><strong>{title(p)}</strong><small>{p.city} · {p.years} years</small></div>
            </div>
            <p>{p.project}</p>
            <div className={h.tags}>{p.skills.split(",").slice(0,4).map(skill=><span key={skill}><BrandLogo label={skill.trim()} size={16} gap={4}/>{skill.trim()}</span>)}</div>
            <a href={href(p)}>{examples?"Profile example":"Profile"} · {p.name} <ArrowUpRight size={17}/></a>
          </div>)}
        </Spotlight></div>
      </div> : mode==="timing" ? <div className={h.calendar}>
        <div className={h.binding} aria-hidden="true"/>
        <Spotlight label={examples?"Profile examples":"Compare experience"}>
          {Array.from({length:Math.ceil(people.length/3)},(_,group)=>
            <div key={group} className={h.chart}>{people.slice(group*3,group*3+3).map(p=>
              <a key={p.id} href={href(p)}>
                <div className={h.face}><Portrait profile={p}/></div>
                <div><strong>{title(p)}</strong><small>{p.city} · {p.availability}</small>
                  <div className={h.meter}><i style={{width:p.years/Math.max(1,...people.map(item=>item.years))*100+"%"}}/></div>
                </div>
                <b>{p.years} yrs</b>
              </a>)}</div>)}
        </Spotlight>
      </div> : <div className={h.city}>
        <div className={h.sky} aria-hidden="true">
          <div className={h.sun}/>
          <svg viewBox="0 0 440 160" fill="none">
            <path d="M0 157V80h37v23h30V38h16V16h10v22h16v67h38V65h40v65h30V82h20V55h44V104h35V28h42v64h17V65h36v92Z" fill="#40baa1"/>
            <path d="M0 160v-31h54V96h76v48h46V89l35-27v82h51v-22h31V79h51v48h39v-14h57v47Z" fill="#146d68"/>
            <path d="M0 135Q145 20 252 95T440 48" stroke="#fff" strokeWidth="3" strokeDasharray="6 6"/>
          </svg>
          <MapPin size={48}/>
        </div>
        <Spotlight label={label}>{people.map(p=>
          <a key={p.id} className={h.local} href={href(p)}><div className={h.face}><Portrait profile={p}/></div>
            <div><strong>{title(p)} · {p.years} yrs</strong><small><Clock3 size={14}/>{p.availability}</small></div>
            <ArrowUpRight/>
          </a>)}</Spotlight>
      </div>}
    </div>
  </header>;
}
