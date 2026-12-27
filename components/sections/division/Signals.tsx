"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Clock, Files, ShieldCheck, BrainCircuit, Database, Users, Target, Activity } from "lucide-react";
import s from "./Signals.module.css";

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
      <div className={s.top}><Users /> Hiring pipeline <span>Example</span></div>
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

export function InvoiceFlow() {
  const [volume,setVolume] = useState(1000);
  const [review,setReview] = useState(15);
  const exceptions = volume * review / 100;
  const matched = volume - exceptions;
  return <section className={s.flow} id="invoice">
    <div className={s.layout}>
      <div>
        <div className={s.kicker}>AI in finance operations</div>
        <h2>Which invoices need a second look?</h2>
        <p>AI reads each invoice. Software checks it against purchase orders and goods receipts. Finance sees the price differences, missing records and duplicate charges that need a decision.</p>
        <label>Monthly invoices <b>{volume.toLocaleString("en-IN")}</b>
          <input type="range" min="500" max="10000" step="500" value={volume} onChange={e=>setVolume(+e.target.value)} />
        </label>
        <label>Share needing review <b>{review}%</b>
          <input type="range" min="0" max="100" step="5" value={review} onChange={e=>setReview(+e.target.value)} />
        </label>
        <a href="/technology/services/data-ai/ai-enablement">Explore AI engineering <ArrowUpRight /></a>
      </div>
      <div className={s.art}>
        <div className={s.sheet}>
          <div className={s.top}><Files /> Invoice routing <span>Estimate</span></div>
          <div className={s.plot} aria-hidden="true">
            {Array.from({length:100},(_,i) => <i key={i} data-alert={i>=100-review} style={{transitionDelay:(i%10)*18+"ms"}} />)}
          </div>
          <div className={s.legend} aria-live="polite">
            <div><strong>{matched.toLocaleString("en-IN")}</strong>Matched</div>
            <div><strong>{exceptions.toLocaleString("en-IN")}</strong>For review</div>
          </div>
        </div>
        <div className={s.float}><ShieldCheck /><strong>{100-review}%</strong>Match rate<Wave /></div>
      </div>
    </div>
  </section>;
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
    talent:["AI engineers and evaluation specialists","Ask for a failed answer from a real deployment. A strong candidate can trace it to the retrieved text, explain how they fixed it and show the test that stops it recurring."]
  },
  {
    label:"Data platforms", icon:Database, color:"#ffac84",
    home:["Keep sales and finance on the same numbers.","When a customer returns an order, the revenue dashboard should change too. Data engineers connect those events and flag differences before the books close."],
    technology:["Make a data pipeline safe to replay.","Use order IDs to reconcile late events, monitor missing batches and quarantine invalid records. A replay should restore missing sales without counting a transaction twice."],
    talent:["Data engineers and analytics engineers","Ask how they recovered from a missed overnight load. Look for a plan to replay the batch, reconcile totals with finance and notify dashboard users when the numbers are reliable."]
  },
  {
    label:"Cloud security", icon:ShieldCheck, color:"#84e6d8",
    home:["Keep access in step with job changes.","A transfer between departments can leave someone with access to both teams’ records. Identity engineers connect role changes to permissions and flag exceptions for review."],
    technology:["Limit what an automated agent can change.","Give each service its own identity. Separate read and write permissions, require approval for sensitive actions and record which identity made each change."],
    talent:["Cloud security and identity engineers","Give the candidate a contractor exit scenario. Ask how they would revoke sessions, find shared credentials and prove access ended across applications and cloud accounts."]
  }
];

function PriorityVisual({ active }: { active: number }) {
  const { icon: Icon, label, color } = themes[active];
  return <div key={label} className={s.forecast} aria-live="polite">
    <div className={s.top}><Icon />{label}<span>Example</span></div>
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
  const [title,copy] = theme[page];
  return <section id="priorities-in-focus" className={s.fields} data-page={page}>
    <div className={s.inner}>
      <div className={s.kicker}>{page === "talent" ? "Technical screening" : page === "home" ? "Technology priorities" : "Engineering decisions"}</div>
      <h2>{{home:"Where to invest next",talent:"What to ask your next specialist",technology:"Three tests for real-world systems"}[page]}</h2>
      <div className={s.selector}>
        {themes.map(({label,icon:Icon,color},i) =>
          <button key={label} style={{background:active===i ? color : undefined}} aria-pressed={active===i} onClick={()=>choose(i)}><Icon />{label}</button>)}
      </div>
      <div className={s.feature} style={{background:theme.color}}>
        <div key={active} aria-live="polite"><h3>{title}</h3><p>{copy}</p>
          <a href={page==="talent"?"/network":page==="technology"?"#priorities":"/technology"}>{page==="talent"?"Explore talent":page==="technology"?"Explore services":"See technology services"} <ArrowUpRight /></a>
        </div>
        {page==="home" ? <PriorityVisual active={active} /> : <div key={theme.label} className={s.orbit} aria-hidden="true"><theme.icon /></div>}
      </div>
    </div>
  </section>;
}
