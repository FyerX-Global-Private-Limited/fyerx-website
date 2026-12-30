"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, ArrowRight, RotateCcw } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { TECHNOLOGY_CASE_STUDIES } from "@/data/technology-case-studies";
import s from "./Experience.module.css";

const skills = [
  {
    name:"AI & machine learning", tools:["Python","PyTorch","Databricks"], colour:"#bba5ff",
    service:"data-ai/ai-enablement", role:"Machine learning engineers", slug:"machine-learning-engineers",
    task:"Forecast demand by store", copy:"A promotion can sell out one location and leave another overstocked. We combine sales, stockouts and promotion dates so buyers can plan the next order by store.",
    question:"How would you measure lost demand when a shelf was empty?",
    evidence:"Look for a backtest against earlier weeks, a simple baseline and a separate error check for stockouts.",
    test:"An assistant quotes an expired policy", action:"Check the citation", result:"Answer withheld", trace:["Find both versions","Compare effective dates","Send the conflict to a reviewer"],
    why:"We test whether a support assistant can identify conflicting sources before an agent sends a reply."
  },{
    name:"Data engineering", tools:["Snowflake","Airflow","Python"], colour:"#ffad82",
    service:"data-ai/data-engineering-platforms", role:"Data engineers", slug:"data-engineers",
    task:"Close the books after late returns",copy:"Returns often reach finance a day after the original sale. We link both events to the order so that a late file adjusts revenue only once.",
    question:"How would you recover a failed batch without doubling revenue?",
    evidence:"Ask for the event key, the restart point and a reconciliation of order totals before and after replay.",
    test:"A payment file arrives twice",action:"Replay the file",result:"One payment posted",trace:["Read order 2048","Match its payment ID","Skip the duplicate entry"],
    why:"We replay interrupted imports and compare the ledger with the source file. The second run must leave the balance intact."
  },{
    name:"Cloud infrastructure",tools:["AWS","Azure","Terraform"],colour:"#8ddafe",
    service:"cloud-devops/platform-engineering", role:"Cloud architects",slug:"cloud-architects",
    task:"Prepare for a peak sales day",copy:"A busy checkout can run out of database connections before it runs out of servers. We test both limits and plan how capacity should grow as orders arrive.",
    question:"Which dependency would run out of capacity first?",
    evidence:"Ask the architect to explain a load test, the cost of extra capacity and what happens when one region fails.",
    test:"A reporting account tries to edit payroll",action:"Test the permission",result:"Write blocked",trace:["Identify the reporting service","Check read-only access","Deny the edit and record the attempt"],
    why:"We verify what each application can read and change, then check that the operations team can trace a rejected request."
  },{
    name:"DevOps & reliability",tools:["GitHub Actions","Docker","Kubernetes"],colour:"#82edd0",
    service:"cloud-devops/devops-ci-cd",role:"DevOps engineers",slug:"devops-engineers",
    task:"Release a new checkout safely",copy:"Start with a small share of orders. If payments fail more often on the new version, the release pipeline can restore the previous one while engineers investigate.",
    question:"What would make you stop a release in the first five minutes?",
    evidence:"Listen for a named metric, an agreed threshold and a recent rollback the engineer personally ran.",
    test:"Errors climb after a deployment",action:"Trigger rollback",result:"Previous version restored",trace:["Detect failed checkouts","Stop the rollout","Verify a payment on the stable build"],
    why:"We rehearse recovery before a release so the on-call engineer knows which signal to trust and how to reverse the change."
  }
];

export function Stack() {
  const [active,setActive]=useState(0);
  const item=skills[active];
  return <div className={s.stack} style={{"--tone":item.colour} as CSSProperties}
    onPointerMove={e=>{
      if(e.pointerType!=="mouse") return;
      const box=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--turn", ((e.clientX-box.left)/box.width-.5)*32+"deg");
    }} onPointerLeave={e=>e.currentTarget.style.removeProperty("--turn")}>
    <div className={s.tower} aria-hidden="true">
      {skills.map(({name,colour},i)=><div className={s.plate} key={name}
        style={{top:(i*14+8)+"%",zIndex:4-i,backgroundColor:colour,opacity:active===i?1:.54,translate:active===i?"0 -10%":"none"}}>
        <div key={active}>{skills[i].tools.map(label=><BrandLogo key={label} label={label} size={54} badge/>)}</div>
      </div>)}
    </div>
    <div className={s.switches}>{["AI & ML","Data","Cloud","DevOps"].map((name,i)=>
      <button key={name} aria-pressed={i===active} onClick={()=>setActive(i)}>{name}</button>)}</div>
    <a key={item.name} className={s.stackLink} href={"/technology/services/"+item.service}>{item.name} <ArrowUpRight/></a>
  </div>;
}

export function Engineering({page}:{page:"home"|"technology"|"talent"}) {
  const [index,select]=useState(0);
  const [ran,setRan]=useState(false);
  const item=skills[index];
  const hire=page==="talent", lab=page==="technology";
  return <section id={lab?"priorities-in-focus":"engineering"} className={s.section} data-mode={page}
    style={{"--tone":item.colour} as CSSProperties}>
    <div className={s.wrap}>
      <small>{hire?"Technical recruitment":lab?"Engineering tests":"Engineering services"}</small>
      <h2>{hire?"Who should you hire?":lab?"What happens when a system fails?":"AI, data, cloud and DevOps in practice"}</h2>
      <div className={s.bench}>
        <div className={s.menu}>{skills.map((skill,i)=>
          <button key={skill.name} aria-pressed={index===i} onClick={()=>{select(i);setRan(false)}}>
            <BrandLogo label={skill.tools[0]} size={40} badge/>{skill.name}<ArrowRight/>
          </button>)}
        </div>
        <article key={item.name} className={s.detail}>
          <div className={s.tools}>{item.tools.map(tool=><span key={tool}><BrandLogo label={tool} size={26} gap={7} badge/>{tool}</span>)}</div>
          <h3>{hire?item.role:lab?item.test:item.task}</h3>
          <p>{hire?item.question:lab?item.why:item.copy}</p>
          {lab && <div className={s.test}>
            <button onClick={()=>setRan(!ran)}>{ran?<><RotateCcw/>Reset test</>:<>{item.action}<ArrowRight/></>}</button>
            <ol key={String(ran)} data-run={ran}>{item.trace.map((step,i)=><li key={step} style={{animationDelay:i*.38+"s"}}><Check/>{step}</li>)}</ol>
            <strong role="status">{ran?item.result:"Ready to run"}</strong>
          </div>}
          {hire && <details><summary>What a strong answer covers</summary><p>{item.evidence}</p></details>}
          <a href={hire?"/hire/"+item.slug:"/technology/services/"+item.service}>
            {hire?"Hire "+item.role.toLowerCase():item.name+" services"} <ArrowUpRight/>
          </a>
        </article>
      </div>
    </div>
  </section>;
}

export function Scope() {
  const [index,select]=useState(0);
  const study=TECHNOLOGY_CASE_STUDIES[index];
  return <section className={s.section}>
    <div className={s.wrap}>
      <small>Delivery blueprints</small>
      <h2>What goes into a statement of work?</h2>
      <div className={s.bench}>
        <div className={s.menu}>{TECHNOLOGY_CASE_STUDIES.map((entry,i)=>
          <button key={entry.slug} aria-pressed={index===i} onClick={()=>select(i)}>{entry.title}<ArrowRight/></button>)}
          <a href="/technology/case-studies">All blueprints <ArrowUpRight/></a>
        </div>
        <article className={s.blueprint} key={study.slug}>
          <small>{study.categoryLabel}</small>
          <h3>{study.title}</h3>
          <p>{study.summary}</p>
          <ol>{study.outputs.map((line,i)=><li key={line} style={{animationDelay:i*.09+"s"}}><Check/>{line}</li>)}</ol>
          <a href={"/technology/case-studies/"+study.slug}>Read the scope <ArrowUpRight/></a>
        </article>
      </div>
    </div>
  </section>;
}

const briefs=[
  ["ServiceNow","Move approvals out of email","ServiceNow developer","Flow Designer","Approval routing","Show how you handle a missing approver."],
  ["SAP","Move balances to S/4HANA","SAP consultant","FI migration","Reconciliation","Explain a balance difference you resolved at cutover."],
  ["Salesforce","Clean up a sales pipeline","Salesforce developer","Apex","Duplicate rules","Walk us through a merge that preserved account history."]
];
export function RoleBuilder(){
  const [choice,select]=useState(0);
  const [lead,toggle]=useState(false);
  const [platform,task,role,a,b,ask]=briefs[choice];
  return <section className={s.section} id="role-builder"><div className={s.wrap+" "+s.split}>
    <div><small>Build a role brief</small><h2>What should the new hire deliver?</h2>
      <div className={s.tasks}>{briefs.map(([name,title],i)=>
        <button key={name} aria-pressed={choice===i} onClick={()=>select(i)}><BrandLogo label={name} size={32}/>{title}</button>)}</div>
      <label className={s.check}><input type="checkbox" checked={lead} onChange={e=>toggle(e.target.checked)}/> Include technical leadership</label>
    </div>
    <div className={s.dossier} aria-live="polite"><div key={platform+lead}>
      <BrandLogo label={platform} size={56} badge/>
      <h3>{lead?"Lead "+role:role}</h3>
      <ol>{[task,a,b,...lead?["Review designs and mentor the delivery team"]:[]].map((text,i)=>
        <li key={text} style={{animationDelay:i*.11+"s"}}><Check/>{text}</li>)}</ol>
      <small>Interview prompt</small><p>{lead?"How would you review the solution before signing off?":ask}</p>
      <a href="#contact">Discuss this role <ArrowUpRight/></a>
    </div></div>
  </div></section>;
}
