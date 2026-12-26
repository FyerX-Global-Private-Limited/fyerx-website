import d from "./details.module.css";
import {Library,Paths,Results} from "./Explore";
import Link from "next/link";
import Image from "next/image";
import {ArrowRight, Search} from "lucide-react";
import {TRUSTBAR_LOGOS} from "@/lib/trustbar-logos";
import {TALENT_CASE_STUDIES as studies} from "@/data/talent-case-studies";
import {blogCards} from "@/lib/editorial/store";
import {roles} from "@/lib/network/roles";
import {Rail,ResumeTool} from "./Rail";
import s from "./network.module.css";

const partners=[
  ["FyerX delivery clients",["Microland","Solenis","CGI","Aspire"]],
  ["Roles via TekWissen",["Ford","Dell","Accenture"]],
  ["Roles via CBREX",["Tavant","Disney"]]
] as const;

export function StaffingLogos(){
  return <section className={d.marks} aria-label="Companies by recruitment channel">
    {partners.map(([title,names],index)=><div key={title}>
      <span>{title}</span>
      <div>{names.map(name=>{
        // The legacy Solenis and Kanini asset filenames are reversed.
        const asset=name==="Solenis"?"kanini":name.toLowerCase();
        const file=index===0?"/images/talent/comp-logo-"+asset+".svg":"/network/"+name.toLowerCase()+(index===1?".svg":".png");
        return <strong key={name}><Image unoptimized width={96} height={46} src={file} alt={name==="Accenture"?"":name}/>{name==="Accenture"&&name}</strong>;
      })}</div>
    </div>)}
  </section>;
}

export function Companies(){
  const logos=TRUSTBAR_LOGOS.filter(item=>item.img);
  return <div className={s.logos}>
    {[0,1].map(i=><div key={i} aria-hidden={i===1}>
      {logos.map(item=><Image key={item.name} src={item.img!} unoptimized alt={item.name} width={108} height={38}/>)}
    </div>)}
  </div>;
}

export function SearchBand(){
  return <div className={s.band}><div className={s.wrap}>
    <div><span className={s.faces}/><h3>Explore the FyerX talent network</h3>Search across {roles.length} technology specialities in India.</div>
    <form action="/network#directory" className={s.search}>
      <input name="q" placeholder="Search for a role or skill" aria-label="Role or skill" maxLength={120}/>
      <button aria-label="Search network" className={s.primary}><Search size={18}/></button>
    </form>
  </div></div>;
}

export function Stories({demo}:{demo:boolean}){
  const voices=[
    ["Engineering lead","The shortlist showed who had handled a failed migration. That gave us a starting point for the technical round."],
    ["Delivery manager","We needed two hours of overlap with London. We could see the working hours and notice periods before booking interviews."],
    ["Head of product","We thought we needed a full team. Talking through the release helped us start with one platform engineer."]
  ];
  return <section className={s.wrap}>
    <h2>{demo?"What hiring teams say":"Hiring outcomes"}</h2>
    {demo&&<p className={s.notice}>Illustrative feedback for design review · Fictional examples</p>}
    <div className={s.voices}>{voices.map(([label,quote],i)=>
      <div key={label}><Image src={"/updatedtalentimage/section11-"+(i+1)+".webp"} unoptimized width={400} height={200} alt=""/>
        <div><strong>{demo?label:studies[i].categoryLabel}</strong>
          <p>{demo?"“"+quote+"”":studies[i].results[0]}</p>
          <a href={"/talent/case-studies/"+studies[i].slug}>Explore a hiring story ↗</a>
        </div>
      </div>)}</div>
  </section>;
}

const articles=[
  ["offshore-engineering-team-vs-individual-hires","Should you hire an offshore team or five individuals?"],
  ["hire-engineers-in-india-without-a-local-office","Hiring engineers in India without opening an office"],
  ["it-layoff-30-day-interview-plan","A 30-day plan to get back into interviews"],
  ["is-your-90-day-notice-period-costing-you-interviews-how-to-switch-jobs-without-resigning","Switching jobs with a 90-day notice period"]
].map(([slug,title])=>({slug,title,cover:""}));

export function Reading(){
  const posts=blogCards({topic:"talent"},4);
  return <section className={s.wrap}><Rail title="Latest from FyerX Talent">
    {(posts.length?posts:articles).map(({slug,title,cover},i)=>
      <a className={s.tile} key={slug} target="_blank" rel="noopener" href={(posts.length?"":"https://fyerx.com")+"/blog/"+slug}>
        {cover?<Image src={cover} alt="" width={360} height={180} unoptimized/>:<Art index={[3,2,1,5][i]}/>}
        <strong>{title}</strong><small>Read article ↗</small>
      </a>)}
  </Rail></section>;
}

function Art({index}:{index:number}){
  return <span className={s.crop}><span style={{backgroundPosition:(index%3)*50+"% "+Math.floor(index/3)*100+"%"}}/></span>;
}

const campaigns=[
  ["AI engineering","Build a team for generative AI","generative-ai-engineers",0],
  ["Enterprise systems","Find your SAP implementation team","sap-consultants",1],
  ["Cloud delivery","Plan a cloud migration","cloud-architects",2],
  ["Platform specialists","Scale your ServiceNow team","servicenow-developers",3],
  ["Data platforms","Hire for your data pipeline","data-engineers",4],
  ["Product teams","Bring in full stack developers","full-stack-developers",5]
] as const;

const categories=["Enterprise","Enterprise","Enterprise","Data","Data","AI","AI","Engineering","Engineering","AI","Cloud","Cloud","Security","Enterprise","Enterprise","Engineering","Engineering","Quality","Data","Engineering"];
export function Highlights(){
  return <>
    <section className={s.white}><div className={s.wrap}>
      <Rail title="Trending now" wide>{campaigns.map(([label,title,slug,index])=>
        <a key={slug} className={s.poster} href={"/hire/"+slug}>
          <Art index={index}/><small>{label}</small><strong>{title}</strong><b>Explore role →</b>
        </a>)}</Rail>
    </div></section>
    <section className={s.wash}><div className={s.wrap}>
      <Rail title="Explore by specialty" groups={categories}>
        {roles.map(role=><div className={s.tile} key={role.slug}>
          <small>{role.specialty}</small><strong>Hire {role.title}</strong>
          <span>{role.project}</span><b>{role.skills.slice(0,3).join(" · ")}</b><small><Link prefetch={false} href={"/network?role="+role.slug+"#directory"}>Browse profiles ↗</Link></small>
          <Link href={"/hire/"+role.slug}>View hiring guide →</Link>
        </div>)}
      </Rail>
    </div></section>
  </>;
}

const aws="https://aws.amazon.com/certification/certified-solutions-architect-associate/";
const azure="https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/";
const google="https://cloud.google.com/learn/certification/data-engineer";
const degrees=[
  ["IIT Madras","BS in Data Science and Applications","https://study.iitm.ac.in/ds/"],
  ["University of Illinois","Master of Computer Science","https://www.coursera.org/degrees/master-of-computer-science-illinois"],
  ["Georgia Tech","Online MS in Computer Science","https://omscs.gatech.edu/"]
];
const resources=[
  {title:"Popular certifications",items:[
    ["AWS","Solutions Architect Associate",aws],["Microsoft","Azure Fundamentals",azure],
    ["Google Cloud","Professional Data Engineer",google],["Microsoft","Explore credentials","https://learn.microsoft.com/en-us/credentials/"]]},
  {title:"Courses for your next role",items:[
    ["Cloud architecture","AWS Skill Builder","https://skillbuilder.aws/"],["CRM development","Salesforce Trailhead","https://trailhead.salesforce.com/"],
    ["Enterprise software","SAP Learning","https://learning.sap.com/"],["Data and AI","Microsoft Learn","https://learn.microsoft.com/en-us/training/"]]},
  {title:"Online degrees in technology",items:degrees},
  {title:"Live webinars and workshops",items:[
    ["AWS","Cloud events and workshops","https://aws.amazon.com/events/"],["Microsoft","Virtual training days","https://events.microsoft.com/"],
    ["Google Cloud","Next events and on-demand sessions","https://cloud.google.com/events"],["Salesforce","CRM webinars","https://www.salesforce.com/events/webinars/"]]}
];

const careerPaths=[
  {title:"Fresher jobs",paths:[
    ["Engineering","Junior Java developer","Build a Spring Boot endpoint and show how you test an invalid request."],
    ["Data","Reporting analyst","Explain why two sales reports disagree using joins and date filters."],
    ["Cloud","Cloud support associate","Walk through an access issue using service logs and permissions."],
    ["Quality","QA engineer","Write a regression test for an order that was charged twice."],
    ["Engineering","Frontend developer","Show a responsive interface that works with a keyboard."],
    ["Enterprise","Salesforce associate","Demonstrate an approval flow and the permissions behind it."]
  ]},
  {title:"Internships",paths:[
    ["Data","Data science intern","Compare a simple baseline with your model on a held-out sample."],
    ["Engineering","Full stack intern","Connect a form to an API and save the result to a database."],
    ["Enterprise","ServiceNow intern","Design a service request with a manager approval step."],
    ["Cloud","DevOps intern","Run a test suite automatically when a pull request opens."],
    ["Quality","Automation intern","Show a reliable browser test that waits for a page update."],
    ["Data","AI intern","Test a document assistant against a set of known answers."]
  ]}
];

export function Resources({demo}:{demo:boolean}){
  return <>
    <Results items={studies.map(({title,clientName,slug,summary,metrics})=>({title,clientName,slug,summary,metrics}))}/>
    <div className={s.band}><div className={s.wrap}><h2>Looking for your next job?</h2>
      <a className={s.primary} href="https://careers.fyerx.com">Browse openings <ArrowRight size={18}/></a></div></div>
    <Paths options={careerPaths}/>
    <Library groups={resources}/>
    <section className={s.wrap}>
      <div className={s.feature}>
        <div><h2>Turn your project into a résumé highlight</h2><p>Describe the work you owned and what changed. Download the outline to use in your CV.</p><ResumeTool/></div><Art index={1}/>
      </div>
    </section>
    <Stories demo={demo}/>
    <section className={s.wrap}>
      <div className={s.offshore}>
        <div><h2>Building an offshore team in India?</h2><p>Share your time zone, project milestones and the roles you need first.</p><Link className={s.primary} href="/contact?form=talent">Talk to FyerX →</Link></div>
        <Image src="/network/team.webp" width={600} height={400} alt="" unoptimized/>
      </div>
    </section>

  </>;
}
