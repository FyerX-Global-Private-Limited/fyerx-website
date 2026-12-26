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
import {StaffingLogos} from "../network/Showcase";
import s from "../network/network.module.css";
import {Builder,Calculator,TimePlanner} from "./Tools";
import c from "./Landing.module.css";

const root="/offshore-staffing";
const contact="/contact?form=talent";
const skills=offerings.filter(p=>p.role);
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
  const title=(page.city ? "Offshore IT staffing in India for "+page.label+" businesses" :
    page.role ? page.title+" teams in India" : page.label+(page.tool?" for offshore IT staffing":" in India"))+" | FyerX";
  const url=SITE_URL+path;
  const images=[SITE_URL+picture(page)];
  return {
    title:{absolute:title},description:page.description,alternates:{canonical:url},
    robots:{index:!await isNetworkPreview()},
    openGraph:{title,description:page.description,url,images},
    twitter:{card:"summary_large_image" as const,title,description:page.description,images}
  };
}

function Directory({page}:{page:Offering}){
  const groups=[
    {name:"Hiring models",items:models},
    {name:"Technology teams",items:skills},
    {name:"Markets",items:regions}
  ];
  return <section className={c.section}>
    <h2>Explore offshore staffing</h2>
    <div className={c.index}>{groups.map(({name,items})=><details key={name} open={page.path===root||items.includes(page)}>
      <summary>{name}</summary>
      <div>{items.map(item=><Link prefetch={false} key={item.path} href={item.path} aria-current={item===page?"page":undefined}>
        {item.city&&<Image unoptimized width={44} height={44} src={picture(item)} alt=""/>}
        {item.label}<ArrowUpRight size={18}/></Link>)}</div>
    </details>)}</div>
  </section>
}

export function Landing({path}:{path:string}){
  const page=lookup(path);
  const role=page.role?findRole(page.role):undefined;
  const home=path===root;
  const heading=page.title+" "+page.accent;
  const crumbs=[["FyerX","/"],["Offshore staffing",root]];
  if(!home) crumbs.push([page.label,path]);
  const schema=[
    {"@context":"https://schema.org","@type":page.tool?"WebPage":"Service",name:heading,url:SITE_URL+path,
      description:page.description,image:SITE_URL+picture(page),
      ...(!page.tool&&{provider:{"@type":"Organization",name:"FyerX",url:SITE_URL}}),
      ...(page.city&&{areaServed:{"@type":"Country",name:page.label}})},
    {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:crumbs.map(([name,url],i)=>({
      "@type":"ListItem",position:i+1,name,item:SITE_URL+url
    }))}
  ];
  return <div className={c.page} data-tone={page.image%4}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <div className={c.hero}>
      <div>
        <nav aria-label="Breadcrumb">{crumbs.map(([name,url])=><Link key={url} href={url}>{name}</Link>)}</nav>
        <h1>{page.title} <em>{page.accent}</em></h1>
        <p>{page.description}</p>
        <div className={c.actions}>
          <Link className={c.button} href={page.tool?"#planner":contact}>{page.tool?"Start planning":"Discuss your brief"} <ArrowRight size={18}/></Link>
          <Link href={role?"/network?role="+role.slug+"#directory":home?"#models":root}>{role?"Browse profiles":home?"Compare models":"All solutions"} ↗</Link>
        </div>
      </div>
      <figure>
        <Image unoptimized priority src={picture(page)} alt={page.city?page.city+" cityscape":""} width={768} height={768}/>
        <figcaption>{page.city?page.city+"  ↔  India":page.tool?"FyerX  /  Planning tools":page.label}</figcaption>
      </figure>
    </div>
    {!page.tool&&<div className={s.network+" "+s.studio}><StaffingLogos/></div>}
    {page.tool&&<section id="planner" className={c.section}>{page.tool==="cost-calculator"?<Calculator/>:<Builder choices={skills}/>}</section>}
    {page.scenario&&<section className={c.scenario}>
      <div><small>Example assignment</small><h2>{page.scenario}</h2>{page.context&&<p>{page.context}</p>}</div>
      <div><small>What to agree first</small><p>{page.action}</p>
        <details><summary>{page.question}</summary><p>{page.answer}</p></details>
        {(path===usPaths.staffing||page.role==="servicenow-developers")&&<Link href="/us/offshore-it-staffing/servicenow">ServiceNow staffing for US teams ↗</Link>}
      </div>
    </section>}
    {page.zone&&page.city&&<section className={c.section}><TimePlanner zone={page.zone} city={page.city}/></section>}
    {role&&<section className={c.section}>
      <small>Technical interview</small><h2>{role.question}</h2><p>{role.evidence}</p>
      <div className={c.pills}>{role.skills.map(skill=><Link key={skill} href={"/network?q="+encodeURIComponent(skill)+"#directory"}>{skill} ↗</Link>)}</div>
      <Link className={c.button} href={"/hire/"+role.slug}>Hiring guide for {role.title} <ArrowUpRight size={17}/></Link>
    </section>}
    {(home||page.city||page.tool)&&<section className={c.section} id="models">
      <h2>Who should own the work?</h2>
      <div className={c.models}>{[
        ["Permanent placement","FTE","A long-term product owner joins your payroll. Confirm who will employ the hire in India and who signs off the offer."],
        ["Contract to hire","C2H","A paid engagement gives both sides time to assess the fit. Agree on a review date and conversion terms up front."],
        ["Contract staffing","C2C","A supplier provides a specialist for an agreed period. Confirm the contracting parties, rate and timesheet approvals."]
      ].map(([name,code,copy],i)=><Link key={code} href={models[i].path}><strong>{code}</strong><span>{name}<ArrowUpRight/></span><p>{copy}</p></Link>)}</div>
    </section>}
    {!page.tool&&<div className={s.network+" "+s.studio}><Results items={[...TALENT_CASE_STUDIES]}/></div>}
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
    <Directory page={page}/>
    <div className={c.end}><h2>What do you need to deliver?</h2><Link className={c.button} href={contact}>Share your brief <ArrowRight/></Link></div>
  </div>
}
