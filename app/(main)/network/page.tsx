import {Suggestions} from "./Suggestions";
import {StaffingLogos, Highlights, Resources} from "./Showcase";
import Link from "next/link";
import { Portrait } from "./Cards";
import { isNetworkPreview, listings } from "@/lib/network/preview";
import { Search, ArrowRight, Sparkles } from "lucide-react";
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
  const {profiles,total,page,demo,sample} = await listings(filters);
  const pages = Math.ceil(total/12);
  return <div key={query.toString()} className={[s.network,s.studio].join(" ")}>
    <form id="filter" action="/network#directory" method="get"/>
      <header className={s.stage}>
        {profiles.length>=4 && <div className={s.wires} aria-hidden="true">
          {profiles.slice(0,4).map((person,i)=><div key={person.id}>
            <Portrait profile={person}/><b>{person.skills.split(",")[i%2]||person.city}</b>
          </div>)}
        </div>}
        <div className={s.center}>
          <div className={s.eyebrow}><Sparkles size={16}/> FyerX Talent Network</div>
          <h1>Find your next<br/><em>tech hire</em> in India.</h1>
          <p>{sample ? "Explore project experience, compare skills and build a shortlist. FyerX can find available specialists who match your brief." : "Explore the projects people have shipped. Shortlist the specialists you’d like to meet and we’ll arrange introductions."}</p>
          <div className={s.search}><Search aria-hidden="true"/><Suggestions form="filter" initial={filters.q}/>
              <button form="filter" className={s.primary}>Search <ArrowRight size={17}/></button></div>
            <div className={s.popular}>Popular {["SAP","ServiceNow","Python","React"].map(skill=><a key={skill} href={"/network?q="+skill+"#directory"}>{skill}</a>)}</div>
          </div>
      </header>
      <StaffingLogos/>
      <div id="directory" className={s.wrap}>
        <div className={s.line}><h2>{sample ? "Profile examples" : "Meet the talent"} <small>({total})</small></h2><Shortlist/></div>
        <div className={s.quick}>
          <Link href="/network#directory" aria-current={!filters.role&&!filters.q?"page":undefined}>All profiles</Link>
          {["data-scientists","servicenow-developers","sap-consultants","salesforce-developers","machine-learning-engineers","backend-developers"].map(slug=>
            <Link prefetch={false} key={slug} aria-current={filters.role===slug?"page":undefined} href={"/network?role="+slug+"#directory"}>{roles.find(r=>r.slug===slug)?.specialty}</Link>)}
        </div>
        <div className={s.filters}>
          <label>Specialty<select form="filter" name="role" defaultValue={filters.role}><option value="">All specialties</option>
            {roles.map(r=><option key={r.slug} value={r.slug}>{r.specialty}</option>)}</select></label>
          <label>Experience<select form="filter" name="years" defaultValue={filters.years}><option value="">Any experience</option>
            {[2,3,5,8,10,12].map(y=><option key={y} value={y}>{y}+ years</option>)}</select></label>
          <label>City<input form="filter" name="city" maxLength={80} placeholder="Any city" defaultValue={filters.city}/></label>
          <label>Availability<select form="filter" name="availability" defaultValue={filters.availability}><option value="">Any start date</option>
            {["Immediate","Within 30 days","31–60 days","Over 60 days","Ask FyerX"].map(a=><option key={a}>{a}</option>)}</select></label>
          <button form="filter" className={s.primary}>Apply filters</button>
          <Link prefetch={false} href="/network#directory">Reset</Link>
        </div>
      </div>

    <div className={s.wrap} style={{paddingTop:0}}>
      <Cards profiles={profiles} compact/>
      {pages>1 && <nav className={s.line}>
        {page>1 && <Link prefetch={false} href={"?"+query+"&page="+(page-1)+"#directory"}>← Previous</Link>}
        Page {page} of {pages}
        {page<pages && <Link prefetch={false} href={"?"+query+"&page="+(page+1)+"#directory"}>Next →</Link>}
      </nav>}
      </div>
    <Highlights/>
    <Resources demo={demo}/>
    <div className={s.wrap}><h2 className={s.sectionTitle}>Hiring guides by role</h2>
      <Link className={s.primary} href="/offshore-staffing">Explore offshore staffing <ArrowRight size={17}/></Link>
      <div className={s.links}>{roles.map(r=><Link prefetch={false} key={r.slug} href={"/hire/"+r.slug}>Hire {r.title} <ArrowRight size={17}/></Link>)}</div>
    </div>
    <div className={s.band}><div className={s.wrap}><h2>Meet your next hire</h2><a className={s.primary} href="#directory">Browse the network ↑</a></div></div>
  </div>;
}
