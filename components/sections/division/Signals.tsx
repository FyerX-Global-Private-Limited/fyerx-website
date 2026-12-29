"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Clock, Files, ShieldCheck, BrainCircuit, Database, Users, Target, Activity } from "lucide-react";
import s from "./Signals.module.css";
import interview from "./Experience.module.css";

function Wave() {
  return <div className={s.wave} aria-hidden="true">
    {Array.from({length:18}, (_,i) => <i key={i} style={{transform:"rotate(" + (i-9)*2 + "deg)"}} />)}
  </div>;
}

const searches = [
  ["Role agreed", "Skills and start date confirmed", "Mon 10:00"],
  ["Shortlist shared", "Hiring manager reviews profiles", "Tue 14:00"],
  ["Interviews booked", "Panel confirms availability", "Wed 11:00"],
  ["Offer approved", "Terms and joining date agreed", "Fri 10:00"]
];

export function HiringTimeline() {
  const [step,setStep] = useState(1);
  return <div className={s.talent}>
    <div className={s.sheet}>
      <div className={s.top}><Users /> Hiring pipeline <span>Planning view</span></div>
      <div className={s.rows}>
        {searches.map(([title,detail,time],i) =>
          <button key={title} aria-pressed={step === i} data-done={i <= step} onClick={() => setStep(i)}>
            <i>{i <= step ? <Check /> : i+1}</i>
            <span>{title}<sub>{detail}</sub></span>
            <time>{time}</time>
          </button>)}
      </div>
      <div className={s.track}><i style={{width:25*(step+1)+"%"}} /></div>
      <b>{step+1} of 4 milestones complete</b>
    </div>
    <div className={s.float} aria-live="polite">
      <Clock /><strong key={step}>{[0,28,49,96][step]}h</strong>Since role approval<Wave />
    </div>
  </div>;
}

export function Demand({visits,leads,qualified,fit}:{visits:number;leads:number;qualified:number;fit:number}) {
  return <div className={s.demand}>
    <div className={s.sheet}>
      <div className={s.top}><Target /> Monthly forecast</div>
      <div className={s.funnel} aria-live="polite">
        {["Website visits","Enquiries","Qualified leads"].map((title,i) =>
          <div key={title}>{title}<strong>{[visits,leads,Math.round(qualified)][i].toLocaleString("en-IN")}</strong>
            <div className={s.track}><i style={{width:[100,leads/visits*100,qualified/visits*100][i]+"%"}} /></div>
          </div>)}
      </div>
    </div>
    <div className={s.float}><Activity /><strong key={fit}>{fit}%</strong>Of enquiries qualify<Wave /></div>
  </div>;
}

const themes = [
  {
    label:"Applied AI", icon:BrainCircuit, color:"#d5c6ff",
    home:["Give support teams answers they can check.","A service assistant can retrieve the right policy and draft a reply. When two policies conflict, it should show both sources and ask a specialist to decide."],
    technology:["Test the answers before opening access.","Replay resolved tickets against an assistant. Score citation accuracy, check access by user role and route uncertain answers to a reviewer. Repeat the tests after every model change."],

  },
  {
    label:"Data platforms", icon:Database, color:"#ffac84",
    home:["Keep sales and finance on the same numbers.","When a customer returns an order, the revenue dashboard should change too. Data engineers connect those events and flag differences before the books close."],
    technology:["Make a data pipeline safe to replay.","Use order IDs to reconcile late events, monitor missing batches and quarantine invalid records. A replay should restore missing sales without counting a transaction twice."],

  },
  {
    label:"Cloud security", icon:ShieldCheck, color:"#84e6d8",
    home:["Keep access in step with job changes.","A transfer between departments can leave someone with access to both teams’ records. Identity engineers connect role changes to permissions and flag exceptions for review."],
    technology:["Limit what an automated agent can change.","Give each service its own identity. Separate read and write permissions, require approval for sensitive actions and record which identity made each change."],

  }
];

function PriorityVisual({ active }: { active: number }) {
  const { icon: Icon, label, color } = themes[active];
  return <div key={label} className={s.forecast} aria-live="polite">
    <div className={s.top}><Icon />{label}<span>Planning view</span></div>
    {active === 0 ? <>
      <b>Can we accept a return after 30 days?</b>
      <div className={s.reply}>The standard window has closed. Check the order for an extended return period.</div>
      <div className={s.source}><Files /> Returns policy · Section 3</div>
    </> : active === 1 ? <>
      <b>Orders and returns</b>
      <div className={s.columns} aria-hidden="true">{[42,65,51,78,66,83,92].map((height,i) =>
        <i key={i} style={{height:height+"%",animationDelay:i*.06+"s",background:color}} />)}</div>
      <div className={s.source}>Orders 1,200 − returns 48</div>
      <strong>1,152 net orders</strong>
    </> : <>
      <b>Role change · Finance to Sales</b>
      {["Finance access removed","Sales access granted","Audit log updated"].map(item =>
        <div key={item} className={s.source}><Check color="#00746e" />{item}</div>)}
    </>}
  </div>;
}

export function Fields({page}:{page:"home"|"technology"|"talent"}) {
  const [active,choose] = useState(0);
  const theme = themes[active];
  if(page==="talent") return <Screening/>;
  const [title,copy] = theme[page];
  return <section id="priorities-in-focus" className={s.fields} data-page={page}>
    <div className={s.inner}>
      <div className={s.kicker}>{page === "home" ? "Technology priorities" : "Engineering decisions"}</div>
      <h2>{{home:"Where to invest next",technology:"Three tests for real-world systems"}[page]}</h2>
      <div className={s.selector}>
        {themes.map(({label,icon:Icon,color},i) =>
          <button key={label} style={{background:active===i ? color : undefined}} aria-pressed={active===i} onClick={()=>choose(i)}><Icon />{label}</button>)}
      </div>
      <div className={s.feature} style={{background:theme.color}}>
        <div key={active} aria-live="polite"><h3>{title}</h3><p>{copy}</p>
          <a href={page==="technology"?"#priorities":"/technology"}>{page==="technology"?"Explore services":"See technology services"} <ArrowUpRight /></a>
        </div>
        <PriorityVisual active={active} />
      </div>
    </div>
  </section>;
}


const interviews = [
  {
    role: "AI engineer",
    question: "A support assistant quoted an expired refund policy. How would you find out why?",
    evidence: [
      ["Trace the answer", "I’d open the original request and compare the passages the assistant retrieved with the policy in force that day.", "What would you check if the assistant had both versions in front of it?"],
      ["Correct the source", "I’d check whether the index still marks archived documents as current, then rebuild the affected entries.", "How would you keep historical policies available to the audit team?"],
      ["Test the fix", "I’d replay the question for orders placed before and after the policy changed and check each citation.", "Which tests would you keep for the next model release?"]
    ]
  },
  {
    role: "Data engineer",
    question: "The overnight import stopped halfway through. Can finance trust this morning’s sales total?",
    evidence: [
      ["Find the gap", "I’d mark the report as incomplete and compare the last committed order with the source file.", "How would you find missing orders that arrived out of sequence?"],
      ["Recover the batch", "I’d replay the affected window using the order and event IDs to skip transactions already posted.", "How would you handle two partial refunds on the same order?"],
      ["Reconcile the books", "I’d compare order counts, refunds and net sales by currency with finance before reopening the dashboard.", "What would you investigate if the counts matched but the totals differed?"]
    ]
  },
  {
    role: "Cloud security engineer",
    question: "A contractor leaves today. How do you confirm their access has ended?",
    evidence: [
      ["List access", "I’d check group memberships, cloud roles and direct application accounts against the contractor’s identity.", "Who confirms access to tools outside single sign-on?"],
      ["End active sessions", "I’d disable the account, revoke sessions and check whether any shared keys need rotation.", "What happens to a session that was open before the account closed?"],
      ["Verify removal", "I’d check the audit logs for activity after the cutoff and record the confirmation from each application owner.", "What evidence would you attach to the offboarding ticket?"]
    ]
  }
];

function Screening(){
  const [role,setRole]=useState(0);
  const [step,setStep]=useState(0);
  const current=interviews[role];
  const [,answer,next]=current.evidence[step];
  return <section id="priorities-in-focus" className={interview.screening}>
    <div className={interview.wrap}>
      <small>Technical screening</small>
      <h2>What to ask your next specialist</h2>
      <div className={interview.roles}>
        {themes.map(({label},i)=>
          <button key={label} aria-pressed={role===i} onClick={()=>{setRole(i);setStep(0)}}>{label}</button>)}
      </div>
      <div className={interview.session}>
        <div>
          <small>{current.role}</small>
          <h3>{current.question}</h3>
          <p>Listen for</p>
          {current.evidence.map(([name],i)=>
            <button key={name} onClick={()=>setStep(i)} aria-pressed={step===i}>
              {name}<ArrowUpRight size={18}/>
            </button>)}
        </div>
        <div className={interview.transcript} aria-live="polite">
          <div key={answer}>
            <small>What a strong answer sounds like</small>
            <blockquote>“{answer}”</blockquote>
            <div><small>Follow-up question</small>{next}</div>
          </div>
          <a href="/network">Explore talent <ArrowUpRight size={18}/></a>
        </div>
      </div>
    </div>
  </section>;
}
