import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { directory, type Filters } from "@/lib/network/store";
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
    alternates:{canonical:"/network"},robots:{index:!Object.keys(await searchParams).length,follow:true}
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
  const {profiles,total,page} = directory(filters);
  const pages = Math.ceil(total/12);
  return <div key={query.toString()} className={s.network}>
    <form id="filter" action="/network" method="get"/>
      <header className={s.hero}>
        <div className={s.wrap}>
          <div className={s.kicker}>FYERX &nbsp; / &nbsp; TALENT NETWORK</div>
          <h1>Find tech talent<br/><em>in India.</em></h1>
          <p>Search by platform, project experience and start date. Send your shortlist to FyerX for local hiring or an offshore team.</p>
          <div className={s.search}><Search aria-hidden="true"/><input form="filter" aria-label="Search skills or roles" type="search" name="q" maxLength={120} defaultValue={filters.q} placeholder="Role or skill"/>
            <button form="filter" className={s.primary}>Search <ArrowRight size={17}/></button></div>
        </div>
      </header>
      <div className={s.wrap}>
        <div className={s.line}><h2>Talent directory <small>({total})</small></h2><Shortlist/></div>
        <div className={s.filters}>
          <label>Specialty<select form="filter" name="role" defaultValue={filters.role}><option value="">All specialties</option>
            {roles.map(r=><option key={r.slug} value={r.slug}>{r.specialty}</option>)}</select></label>
          <label>Experience<select form="filter" name="years" defaultValue={filters.years}><option value="">Any experience</option>
            {[2,3,5,8,10,12].map(y=><option key={y} value={y}>{y}+ years</option>)}</select></label>
          <label>City<input form="filter" name="city" maxLength={80} placeholder="Any city" defaultValue={filters.city}/></label>
          <label>Availability<select form="filter" name="availability" defaultValue={filters.availability}><option value="">Any start date</option>
            {["Immediate","Within 30 days","31–60 days","Over 60 days","Ask FyerX"].map(a=><option key={a}>{a}</option>)}</select></label>
          <button form="filter" className={s.primary}>Apply filters</button>
          <Link prefetch={false} href="/network">Reset</Link>
        </div>
      </div>

    <div className={s.wrap} style={{paddingTop:0}}>
      <Cards profiles={profiles}/>
      {pages>1 && <nav className={s.line}>
        {page>1 && <Link prefetch={false} href={"?"+query+"&page="+(page-1)}>← Previous</Link>}
        Page {page} of {pages}
        {page<pages && <Link prefetch={false} href={"?"+query+"&page="+(page+1)}>Next →</Link>}
      </nav>}
      <h2>Hiring guides by role</h2>
      <div className={s.links}>{roles.map(r=><Link prefetch={false} key={r.slug} href={"/hire/"+r.slug}>Hire {r.title} <ArrowRight size={17}/></Link>)}</div>
    </div>
  </div>;
}