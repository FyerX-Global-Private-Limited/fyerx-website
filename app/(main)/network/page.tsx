import {Companies, Highlights, Resources} from "./Showcase";
import Link from "next/link";
import Image from "next/image";
import { Specialties } from "./Specialties";
import { isNetworkPreview, listings } from "@/lib/network/preview";
import { Search, ArrowRight, CodeXml, Database, Cloud } from "lucide-react";
import { type Filters } from "@/lib/network/store";
import { roles } from "@/lib/network/roles";
import { Cards } from "./Cards";
import { Shortlist } from "./Shortlist";
import s from "./network.module.css";

export const dynamic = "force-dynamic";
type Props = {searchParams: Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({searchParams}:Props) {
  return {
    title:"Browse technology talent in India | FyerX Network",
    description:"Search by skills, experience and availability. Shortlist specialists for India hiring and offshore projects and request introductions through FyerX.",
    alternates:{canonical:"/network"},robots:{index:!(await isNetworkPreview()) && !Object.keys(await searchParams).length,follow:true}
  };
}

export default async function Network({searchParams}:Props) {
  const params = await searchParams;
  const filters:Filters = {};
  const query = new URLSearchParams();
  for (const key of ["q","role","years","city","availability","page"]) {
    const value = params[key];
    if (typeof value==="string" && value) {
      filters[key] = value.slice(0,120);
      if (key!=="page") query.set(key,filters[key]);
    }
  }
  const {profiles,total,page,demo} = await listings(filters);
  const pages = Math.ceil(total/12);
  return <div key={query.toString()} className={s.network}>
    <form id="filter" action="/network#directory" method="get"/>
      <div className={s.ribbon}>Hiring for a project in India? <Link href="/contact?form=talent">Share a role </Link></div>
      <header className={s.hero}>
        <div className={s.wrap}>
          <div className={s.intro}>
            <div className={s.kicker}>FyerX Talent Network</div>
            <h1>Find your next<br/><em>tech hire in India.</em></h1>
            <p>Compare project experience, skills and availability. Pick the people you'd like to meet and FyerX will arrange introductions.</p>
            <div className={s.search}><Search aria-hidden="true"/><input form="filter" aria-label="Search skills or roles" type="search" name="q" maxLength={120} defaultValue={filters.q} placeholder="Search roles or skills"/>
              <button form="filter" className={s.primary}>Search <ArrowRight size={17}/></button></div>
            <div className={s.popular}>Popular {["SAP","ServiceNow","Python","React"].map(skill=><a key={skill} href={"/network?q="+skill+"#directory"}>{skill}</a>)}</div>
          </div>
          <div className={s.art} aria-hidden="true">
            <div className={s.orbit}/>
            <Image unoptimized priority src="/network/team.webp" width={1200} height={800} alt=""/>
            <span><CodeXml/> Full stack</span><span><Database/> Data & AI</span><span><Cloud/> Cloud</span>
          </div>
        </div>
      </header>
      <Companies/>
      <Highlights/>
      <Specialties items={roles.map(({slug,specialty,skills})=>({slug,specialty,skills}))}/>
      <div id="directory" className={s.wrap}>
        <div className={s.line}><h2>Talent directory <small>({total})</small></h2><Shortlist/></div>
        {demo && <div className={s.notice}>Staging preview � All profiles and portraits are fictional.</div>}
        <div className={s.filters}>
          <label>Specialty<select form="filter" name="role" defaultValue={filters.role}><option value="">All specialties</option>
            {roles.map(r=><option key={r.slug} value={r.slug}>{r.specialty}</option>)}</select></label>
          <label>Experience<select form="filter" name="years" defaultValue={filters.years}><option value="">Any experience</option>
            {[2,3,5,8,10,12].map(y=><option key={y} value={y}>{y}+ years</option>)}</select></label>
          <label>City<input form="filter" name="city" maxLength={80} placeholder="Any city" defaultValue={filters.city}/></label>
          <label>Availability<select form="filter" name="availability" defaultValue={filters.availability}><option value="">Any start date</option>
            {["Immediate","Within 30 days","31-60 days","Over 60 days","Ask FyerX"].map(a=><option key={a}>{a}</option>)}</select></label>
          <button form="filter" className={s.primary}>Apply filters</button>
          <Link prefetch={false} href="/network#directory">Reset</Link>
        </div>
      </div>

    <div className={s.wrap} style={{paddingTop:0}}>
      <Cards profiles={profiles}/>
      {pages>1 && <nav className={s.line}>
        {page>1 && <Link prefetch={false} href={"?"+query+"&page="+(page-1)+"#directory"}> Previous</Link>}
        Page {page} of {pages}
        {page<pages && <Link prefetch={false} href={"?"+query+"&page="+(page+1)+"#directory"}>Next </Link>}
      </nav>}
      </div>
    <Resources demo={demo}/>
    <div className={s.wrap}><h2 className={s.sectionTitle}>Hiring guides by role</h2>
      <div className={s.links}>{roles.map(r=><Link prefetch={false} key={r.slug} href={"/hire/"+r.slug}>Hire {r.title} <ArrowRight size={17}/></Link>)}</div>
    </div>
  </div>;
}
