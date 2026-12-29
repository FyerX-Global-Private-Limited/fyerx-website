import Link from "next/link";
import { ArrowRight, MapPin, Search, UsersRound, CalendarRange, Layers3 } from "lucide-react";
import { type Filters, type Profile } from "@/lib/network/store";
import { findRole } from "@/lib/network/roles";
import { Portrait } from "./Cards";
import { Suggestions } from "./Suggestions";
import s from "./network.module.css";
import h from "./DirectoryHero.module.css";

type Props = { filters:Filters; profiles:Profile[]; total:number };

export function DirectoryHero({filters,profiles,total}:Props) {
  const role = filters.role && findRole(filters.role);
  const term = filters.q || (role && role.specialty);
  const mode = filters.city ? "local" : filters.availability || filters.years ? "timing" : term ? "skills" : "browse";
  const prompt = filters.availability === "Immediate" ? "Immediate start" :
    filters.availability === "Ask FyerX" ? "Start date to confirm" : filters.availability;
  const search = <div className={s.search}><Search aria-hidden="true"/>
    <Suggestions form="filter" initial={filters.q}/>
    <button form="filter" className={s.primary}>Search <ArrowRight size={17}/></button>
  </div>;
  if (mode==="browse") return <header className={s.stage}>
    {profiles.length>=4 && <div className={s.wires} aria-hidden="true">
      {profiles.slice(0,4).map((person,i)=><div key={person.id}>
        <Portrait profile={person}/><b>{person.skills.split(",")[i%2]||person.city}</b>
      </div>)}
    </div>}
    <div className={s.center}>
      <div className={s.eyebrow}><UsersRound size={18}/> FyerX Talent Network</div>
      <h1>Find your next<br/><em>teammate</em> in India.</h1>
      <p>Search by skill, compare project experience and shortlist the people you’d like to meet.</p>
      {search}
      <div className={s.popular}>Popular {["SAP","ServiceNow","Python","React"].map(skill=>
        <a key={skill} href={"/network?q="+skill}>{skill}</a>)}</div>
    </div>
  </header>;

  const heading = filters.city ? "Talent in "+filters.city : prompt || (filters.years ? filters.years+"+ years of experience" : term+" profiles");
  const Icon = mode==="local" ? MapPin : mode==="timing" ? CalendarRange : Layers3;
  return <header className={h.hero} data-view={mode}>
    <div className={h.inner}>
      <div className={h.intro}>
        <Link href="/network"><Icon size={18}/> FyerX Talent Network</Link>
        <h1>{heading}</h1>
        <p>{mode==="local" ? "Compare local experience and notice periods. Confirm office days and travel expectations before an introduction."
          : mode==="timing" ? "Compare experience and notice periods. FyerX confirms the joining date with each person before you schedule a start."
          : "Look at the projects behind each skill. Save profiles to your shortlist and request introductions together."}</p>
        {search}
        <div className={h.actions}><a href="#directory">{total ? "View "+total+(total===1?" profile":" profiles") : "Change filters"} ↓</a>
          <Link href="/network">Clear filters</Link></div>
      </div>
      <div className={h.visual} aria-hidden="true">
        {mode==="local" && <div className={h.radar}><MapPin size={44}/></div>}
        {mode==="timing" && <div className={h.dial}>{Array.from({length:30},(_,i)=>
          <i key={i} style={{transform:"rotate("+i*12+"deg)",animationDelay:i*.08+"s"}}/>)}</div>}
        {profiles.slice(0,3).map(person=><div className={h.person} key={person.id}>
          <div><Portrait profile={person}/></div>
          <b>{mode==="timing" ? person.city : role ? person.skills.split(",")[0] : findRole(person.role)?.specialty || person.skills.split(",")[0]}<small>{person.years} yrs</small></b>
        </div>)}
        {!profiles.length && <div className={h.empty}><Search size={42}/>Try a broader search</div>}
      </div>
    </div>
  </header>;
}
