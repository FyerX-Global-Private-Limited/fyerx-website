"use client";

import { BriefContext } from "./FieldGuide";
import { useContext, useState } from "react";
import { ArrowRight, Check, Plus,
  Rocket, Contact, ClipboardList, Scale, Target, Users, Mail, CalendarCheck, GitBranch, Search, MessageCircle, Sparkles, MapPin, Signpost, FileCheck, Wallet, MessagesSquare, RefreshCw, MousePointerClick, Megaphone, PanelTop, Receipt, Palette, PanelsTopLeft, Smartphone, BookOpen, Film, Briefcase, CalendarRange, UsersRound, Repeat, Timer, Building, UserCheck, Crown, Code, Laptop, Brain, Cloud, ClipboardCheck, ShieldCheck, Coins, Flag, Globe, FileText, Headset, Boxes, ShoppingCart, Handshake, AppWindow, Cable, Layers, MonitorSmartphone, Bot, Package, Database, ChartColumn, BookOpenCheck, Cpu, CloudUpload, GitPullRequest, Server, Activity, Map, Network, ListChecks, Milestone
} from "lucide-react";
import type { ServiceDivision } from "@/lib/service-articles";
import s from "./studio.module.css";

export const marks = {
  "go-to-market-strategy": Rocket,
  "icp-buyer-personas": Contact,
  "marketing-audits": ClipboardList,
  "competitive-positioning": Scale,
  "account-based-marketing": Target,
  "linkedin-lead-generation": Users,
  "outbound-outreach": Mail,
  "landing-pages-nurture": CalendarCheck,
  "attribution-pipeline-reporting": GitBranch,
  "seo": Search,
  "aeo": MessageCircle,
  "geo": Sparkles,
  "local-seo": MapPin,
  "lead-operations-automation": Signpost,
  "ai-content-operations": FileCheck,
  "reporting-spend-guardrails": Wallet,
  "conversational-ai": MessagesSquare,
  "crm-integration": RefreshCw,
  "paid-search": MousePointerClick,
  "paid-social": Megaphone,
  "landing-page-optimisation": PanelTop,
  "analytics-roi-tracking": Receipt,
  "brand-strategy-identity": Palette,
  "website-ux-design": PanelsTopLeft,
  "social-media-management": Smartphone,
  "content-strategy-production": BookOpen,
  "video-production": Film,
  "it-contract-staffing": Briefcase,
  "project-based-staffing": CalendarRange,
  "high-volume-staffing": UsersRound,
  "end-to-end-rpo": Repeat,
  "on-demand-rpo": Timer,
  "enterprise-rpo": Building,
  "permanent-hiring": UserCheck,
  "executive-search": Crown,
  "software-development-roles": Code,
  "servicenow-enterprise-platform-talent": Laptop,
  "data-ai-talent": Brain,
  "devops-cloud-talent": Cloud,
  "hiring-assessments": ClipboardCheck,
  "background-verification": ShieldCheck,
  "compensation-benchmarking": Coins,
  "us-contract-staffing": Flag,
  "remote-team-building": Globe,
  "cross-border-compliance-support": FileText,
  "servicenow": Headset,
  "sap": Boxes,
  "oracle-fusion": ShoppingCart,
  "salesforce": Handshake,
  "microsoft-business-applications": AppWindow,
  "enterprise-automation-integration": Cable,
  "application-modernisation": Layers,
  "connected-experiences": MonitorSmartphone,
  "process-automation": Bot,
  "delivery-foundations": Package,
  "data-engineering-platforms": Database,
  "analytics-reporting": ChartColumn,
  "ai-enablement": BookOpenCheck,
  "mlops": Cpu,
  "cloud-transformation": CloudUpload,
  "devops-ci-cd": GitPullRequest,
  "platform-engineering": Server,
  "reliability-cost": Activity,
  "strategy-roadmap": Map,
  "architecture-leadership": Network,
  "vendor-platform-decisions": ListChecks,
  "transformation-planning": Milestone,
};

type Plan = {
  outputs: string[];
  input: string;
  result: string;
  hint: string;
};
type Props = { division: ServiceDivision; plan: Plan };

export function Brief({plan}: Props) {
  const [chosen, setChosen] = useContext(BriefContext);
  return <div className={s.brief}>
    <div><small>Scope your enquiry</small><h2>What would you like FyerX to deliver?</h2>
    <p>Choose any starting points. Your choices will appear in the enquiry form below.</p></div>
    <div>
      {plan.outputs.map(item=>{
        const included=chosen.includes(item);
        return <button key={item} aria-pressed={included} onClick={()=>setChosen(included ? chosen.filter(x=>x!==item) : [...chosen,item])}>
          {item}{included ? <Check/> : <Plus/>}
        </button>;
      })}
      <a className={s.cta} href="#enquiry">Discuss {chosen.length ? "my brief" : "the scope"} <ArrowRight/></a>
    </div>
  </div>;
}

export function Model({division,plan,slug}:Props & {slug:keyof typeof marks}) {
  const Mark=marks[slug];
  const marketing=division==="marketing";
  const talent=division==="talent";
  const [volume,setVolume]=useState(talent ? 40 : 100);
  const [rate,setRate]=useState(marketing ? 20 : talent ? 50 : 80);
  const count=Math.round(volume*rate/100);

  const alternateRate=rate<=90 ? rate+10 : rate-10;
  const difference=Math.abs(Math.round(volume*alternateRate/100)-count);
  return <section className={s.model} id="model">
    <div className={s.shell}>
      <div>
        <small>Interactive example · Illustrative figures</small>
        <h2>{plan.result}</h2>
        <p>{plan.hint}</p>
        <label>{plan.input}<b>{volume.toLocaleString("en-US")}</b>
          <input type="range" min="10" max={talent?200:1000} step="10" value={volume} onChange={e=>setVolume(Number(e.target.value))}/>
        </label>
        <label>Target share<b>{rate}%</b>
          <input type="range" min="0" max="100" step="5" aria-valuetext={rate+" percent"} value={rate} onChange={e=>setRate(Number(e.target.value))}/>
        </label>
        <span className={s.change}>At {alternateRate}%, you’d see {difference} {alternateRate>rate?"more":"fewer"} for the same volume.</span>
      </div>
      <div className={s.chart}>
        <div aria-live="polite" aria-atomic="true"><strong key={count}>{count}</strong> of {volume}<p>{plan.result}</p></div>
        <div className={s.units} aria-hidden="true">
          {Array.from({length:20},(_,i)=>{
            const portion=Math.min(1,Math.max(0,20*count/volume-i));
            return <div key={i}>
              <Mark/>
              <div style={{clipPath:"inset("+(1-portion)*100+"% 0 0)"}}>
                <Mark/>
              </div>
            </div>;
          })}
        </div>
        <span>Each symbol represents 5% of the total.</span>
        <span>{volume-count} remaining · Rounded to whole units</span>
      </div>
    </div>
  </section>;
}

type Example = { title:string; input:string; decision:string; output:string };

export function Walkthrough({example, division}:{example:Example; division:ServiceDivision}) {
  const [step,setStep]=useState(0);
  const labels = {
    marketing:["The brief","Our approach","The handoff"],
    talent:["The requirement","Our approach","What you receive"],
    technology:["Starting point","Engineering decision","Delivery"]
  }[division];
  const descriptions=[example.input,example.decision,example.output];
  return <section className={s.story} id="example">
    <div className={s.shell}>
      <div><small>Worked example</small><h2>{example.title}</h2></div>
      <div className={s.sequence}>
        {labels.map((label,i)=><button key={label} onClick={()=>setStep(i)} aria-pressed={i===step}>
          <span>{i+1}</span>{label}
        </button>)}
        <div className={s.track}><div style={{width:(step+1)*100/3+"%"}}/></div>
        <p key={step} aria-live="polite">{descriptions[step]}</p>
        <button onClick={()=>setStep((step+1)%3)}>{step===2?"Start again":labels[step+1]} <ArrowRight/></button>
      </div>
    </div>
  </section>;
}