import {networkTitle} from "@/lib/hiring-titles";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {ProfileGuide} from "./ProfileGuide";
import {DirectoryHero} from "./DirectoryHero";
import {StaffingLogos, Highlights, Resources} from "./Showcase";
import Link from "next/link";

import { isNetworkPreview, listings } from "@/lib/network/preview";
import { ArrowRight } from "lucide-react";
import { type Filters } from "@/lib/network/store";
import { roles } from "@/lib/network/roles";
import { Cards } from "./Cards";
import { Shortlist } from "./Shortlist";
import s from "./network.module.css";

export const dynamic = "force-dynamic";
type Props = {searchParams: Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({searchParams}:Props) {
  const title=networkTitle(await searchParams);
  return {
    title:{absolute:title},openGraph:{title},twitter:{title},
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
    <form id="filter" action="/network" method="get"/>
    <DirectoryHero examples={sample} filters={filters} profiles={profiles} total={total}/>
    {!query.toString() && <StaffingLogos/>}
      <div id="directory" className={s.wrap}>
        <div className={s.line}><h2>{sample ? "Profile examples" : "Meet the talent"} <small>({total})</small></h2><Shortlist/></div>
        <div className={s.quick}>
          <Link href="/network#directory" aria-current={!filters.role&&!filters.q?"page":undefined}>All profiles</Link>
          {["data-scientists","servicenow-developers","sap-consultants","salesforce-developers","machine-learning-engineers","backend-developers"].map(slug=>
            <Link prefetch={false} key={slug} aria-current={filters.role===slug?"page":undefined} href={"/network?role="+slug}><BrandLogo label={roles.find(r=>r.slug===slug)?.specialty} size={22} gap={5} badge/>{roles.find(r=>r.slug===slug)?.specialty}</Link>)}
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
    <ProfileGuide key={query.toString()} filters={filters}/>
    <Highlights/>
    <Resources demo={demo}/>
    <div className={s.band}><div className={s.wrap}><h2>Ready to compare profiles?</h2><a className={s.primary} href="#directory">Browse the network ↑</a></div></div>
  </div>;
}
