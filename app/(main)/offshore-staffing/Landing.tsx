import { BrandLogo } from "@/components/ui/BrandLogo";
import {BuyerGuide} from "../hire/BuyerGuide";
import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowUpRight, ArrowRight} from "lucide-react";
import {offerings, type Offering} from "@/data/offshore";
import {usOffers,usPaths} from "@/data/us-offers";
import {SITE_URL} from "@/data/seo-metadata";
import {isNetworkPreview} from "@/lib/network/preview";
import {findRole} from "@/lib/network/roles";
import {TALENT_CASE_STUDIES} from "@/data/talent-case-studies";
import {Results} from "../network/Explore";
import {HiringGuide} from "../hire/HiringGuide";
import {Motion,Roles,Journey} from "./Experience";
import {HiringHero} from "../hire/HiringHero";
import {StaffingLogos,Reading} from "../network/Showcase";
import s from "../network/network.module.css";
import {Builder,Calculator,TimePlanner} from "./Tools";
import c from "./Landing.module.css";

const root="/offshore-staffing";
const contact="/contact?form=talent";
const skills=offerings.filter(p=>p.role&&!p.us);
const usSkills=offerings.filter(p=>p.us);
const regions=offerings.filter(p=>p.city);
const models=offerings.filter(p=>!p.city&&!p.role&&!p.tool&&p.path!==root);
const picture=(page:Offering)=>"/offshore/"+page.image+".webp";

function lookup(path:string){
  const page=offerings.find(p=>p.path===path);
  if(!page) notFound();
  return page;
}

export async function metadataFor(path:string){
  const page=lookup(path);
  const role=page.role && findRole(page.role);
  const usa=path==="/us/offshore-it-staffing";
  const title=(usa ? "Offshore IT Staffing Services for US Companies"
    : page.city ? "Offshore IT Staffing for "+page.label+" | Hire in India"
    : role ? "Hire offshore "+role.title+(page.us?" for US teams":" in India")
    : page.label+(page.tool?" for offshore IT staffing":" in India"))+" | FyerX";
  const description=usa
    ? "Hire offshore IT staff in India for US projects. Compare individual consultants and dedicated teams, plan US working hours and estimate monthly staffing costs."
    : page.description;
  const url=SITE_URL+path;
  const images=[SITE_URL+picture(page)];
  return {
    title:{absolute:title},description,alternates:{canonical:url},
    robots:{index:!await isNetworkPreview()},
    openGraph:{title,description,url,images},
    twitter:{card:"summary_large_image" as const,title,description,images}
  };
}

function Directory({page}:{page:Offering}){
  const groups=[
    {name:"Hiring models",items:models},
    {name:"Global offshore roles",items:skills},
    {name:"US offshore roles",items:usSkills},
    {name:"Markets",items:regions}
  ];
  return <section className={c.section}>
    <h2>Explore offshore staffing</h2>
    <div className={c.index}>{groups.map(({name,items})=><details key={name} open={page.path===root||items.includes(page)}>
      <summary>{name}</summary>
      <div>{items.map(item=><Link prefetch={false} key={item.path} href={item.path} aria-current={item===page?"page":undefined}>
        {item.city&&<Image unoptimized width={44} height={44} src={picture(item)} alt=""/>}
        <BrandLogo label={item.label} size={24} gap={2} badge/>{item.label}<ArrowUpRight size={18}/></Link>)}</div>
    </details>)}</div>
  </section>
}

export async function Landing({path}:{path:string}){
  const page=lookup(path);
  const role=page.role?findRole(page.role):undefined;
  const home=path===root;
  const heading=page.title+" "+page.accent;
  const crumbs=[["FyerX","/"],["Offshore staffing",root]];
  const us=!!page.us||path===usPaths.staffing;
  if(page.us) crumbs.push(["US staffing",usPaths.staffing]);
  if(!home) crumbs.push([page.label,path]);
  const schema=[
    {"@context":"https://schema.org","@type":page.tool?"WebPage":"Service",name:heading,url:SITE_URL+path,
      description:page.description,image:SITE_URL+picture(page),
      ...(!page.tool&&{provider:{"@type":"Organization",name:"FyerX",url:SITE_URL}}),
      ...((us||page.city)&&{areaServed:{"@type":"Country",name:us?"United States":page.label}})},
    {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map(([name,url],i)=>({
      "@type":"ListItem",position:i+1,name,item:SITE_URL+url
    }))}
  ];
  const hero=<HiringHero role={role} page={page} image={picture(page)} crumbs={crumbs}/>;
  const assignment=<>
    {page.scenario&&<section className={c.scenario}>
      <div><small>Project brief</small><h2>{page.scenario}</h2>{page.context&&<p>{page.context}</p>}</div>
      <div><small>What to agree first</small><p>{page.action}</p>
        <details><summary>{page.question}</summary><p>{page.answer}</p></details>
        {(path===usPaths.staffing||!us&&page.role==="servicenow-developers")&&<Link href="/us/offshore-it-staffing/servicenow">ServiceNow staffing for US teams ↗</Link>}
      </div>
    </section>}
    {(us||page.zone&&page.city)&&<section className={c.section}><TimePlanner key={path} zone={page.zone??"America/New_York"} city={page.city??"New York"}/></section>}

  </>;
  const planning=<>
    {<section className={c.section} id="models">
      <h2>Choose a hiring model</h2>
      <div className={c.models}>{[
        ["Permanent placement","FTE","Hire someone directly for an ongoing role. FyerX finds and screens candidates, and your team makes the offer."],
        ["Contract to hire","C2H","Start with a paid contract. Agree on a review date and the terms for moving into a permanent role."],
        ["Contract staffing","C2C","Bring in a specialist through a staffing partner for a defined project. Set the rate, duration and approval process together."]
      ].map(([name,code,copy],i)=><Link key={code} href={models[i].path}><strong>{code}<ArrowUpRight aria-hidden="true"/></strong><span>{name}</span><p>{copy}</p></Link>)}</div>
    </section>}
    <section className={c.section}>
      <h2>Plan your first assignment</h2>
      <div className={c.plans}>{offerings.filter(p=>p.tool&&p!==page).map(p=><Link key={p.path} href={p.path}>
        <Image unoptimized src={picture(p)} alt="" width={180} height={180}/>{p.label}<ArrowUpRight/></Link>)}
        {page.tool&&<Link href="/network#directory">Browse the talent network <ArrowUpRight/></Link>}
      </div>
    </section>
    {path===usPaths.staffing&&<section className={c.section}>
      <h2>Working with a US consultancy</h2>
      <div className={c.index}>{usOffers["offshore-it-staffing"].faqs.map(({title,detail})=>
        <details key={title}><summary>{title}</summary><p>{detail}</p></details>)}</div>
    </section>}

  </>;
  const links=<>
    {role&&<div className={c.cross}>
      <Link href={"/hire/"+role.slug}>Hire {role.title} in India ↗</Link>
      <Link href={(us?skills:usSkills).find(p=>p.role===role.slug)!.path}>{us?"Global":"US"} offshore {page.label} ↗</Link>
    </div>}
    <Directory page={page}/>
  </>;
  const list=(us?usSkills:skills).map(({path,label,image,scenario})=>({path,label,image,scenario}));
  const browse=<Roles key={path} items={list} us={us}/>;
  return <div className={c.page} data-tone={page.image%4}>
    <Motion key={path}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>

    {role?<HiringGuide page={page} slug={role.slug} hero={hero} assignment={assignment} planning={planning} relatedPages={<>{browse}{links}</>}/>:<>
      {hero}
      <div className={s.network+" "+s.studio}><StaffingLogos/></div>
    {page.tool&&<section id="planner" className={c.section}>{page.tool==="cost-calculator"?<Calculator/>:<Builder choices={skills}/>}</section>}

      <BuyerGuide key={path} page={page}/>
      {browse}
      {assignment}
      <div id="profiles" className={c.section} style={{paddingBlock:18}}>
        <Link href="/network#directory">Compare individual profiles in Network ↗</Link>
      </div>
      <Journey/>
      {planning}
      <div className={s.network+" "+s.studio}>

        <Results items={[...TALENT_CASE_STUDIES]}/>
        <Reading/>
      </div>
      {links}
      <div className={c.end}><h2>What do you need to deliver?</h2><Link className={c.button} href={contact}>Share your brief <ArrowRight/></Link></div>
    </>}
  </div>;
}
