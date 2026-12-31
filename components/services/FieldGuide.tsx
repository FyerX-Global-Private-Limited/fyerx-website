"use client";

import { createContext, useContext, useState, type ReactNode, type Dispatch, type SetStateAction } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { ServiceDivision } from "@/lib/service-articles";
import { ContactEnquiryForm } from "@/components/sections/contact/ContactEnquiryForm";
import s from "./guide.module.css";

type Note = {
  image: string;
  alt: string;
  question: string;
  before: string;
  after: string;
  items: string[];
  test: string;
};
type Guide = { division: ServiceDivision; note: Note };

export function Comparison({note}: Guide) {
  const [specific, setSpecific] = useState(true);
  return <section className={s.split}>
    <figure className={s.frame}><img src={note.image} alt={note.alt} width="410" height="410" loading="lazy" decoding="async"/></figure>
    <div>
      <small>Sample brief</small>
      <h2>{note.question}</h2>
      <div className={s.switch}>
        <button aria-pressed={!specific} onClick={()=>setSpecific(false)}>First draft</button>
        <button aria-pressed={specific} onClick={()=>setSpecific(true)}>Refined brief</button>
      </div>
      <div aria-live="polite" className={s.quote}>
        <p hidden={specific}>“{note.before}”</p>
        <p hidden={!specific}>“{note.after}”</p>
      </div>
    </div>
  </section>;
}

export function Readiness({note}: Guide) {
  const [ready, update] = useState<string[]>([]);
  return <section className={s.band}>
    <div className={s.split}>
      <div>
        <small>Kickoff checklist</small>
        <h2>What do you already have?</h2>
        <p>Mark what you can bring to the first call. We can work through the gaps together.</p>
        {note.items.map(item=>{
          const active=ready.includes(item);
          return <button key={item} className={s.row} aria-pressed={active}
            onClick={()=>update(active ? ready.filter(value=>value!==item) : [...ready,item])}>
            {item}{active ? <Check/> : <Plus/>}
          </button>;
        })}
      </div>
      <div className={s.board}>
        <div aria-live="polite">
          <strong>{ready.length} / {note.items.length} ready</strong>
          <div className={s.track}><div style={{width:100*ready.length/note.items.length+"%"}}/></div>
          <a href="#enquiry">{ready.length===note.items.length ? "Share your brief" : "Discuss the gaps"} ↗</a>
        </div>
      </div>
    </div>
  </section>;
}

export function Review({note,division, result, input}: Guide & {result:string; input:string}) {
  const [run, replay] = useState(0);
  return <section className={s.split}>
    <div>
      <small>Acceptance test</small>
      <h2>{{marketing:"Before you raise the budget",talent:"Before you sign off",technology:"Before you roll out"}[division]}</h2>
      <p>{note.test}</p>
    </div>
    <div>
      <small>Measurement</small>
      <h2>{result}</h2>
      <details open className={s.metric} onToggle={e=>{if(e.currentTarget.open) replay(value=>value+1)}}>
        <summary>How to read the numbers</summary>
        <div key={run}><strong>{result}</strong><span>{input}</span></div>
        <p>Divide the top count by the total below it and multiply by 100. Compare the same time window and use the same counting rules each time.</p>
        <a href="#model">Try the calculation ↗</a>
      </details>
    </div>
  </section>;
}

export function DivisionLink({division, team, title}: {division: ServiceDivision; team:string; title:string}) {
  return <section className={s.portal}>
    <div className={s.split}>
      <div>
        <small>Beyond {title}</small>
        <h2>Explore FyerX {team}</h2>
      </div>
      <div>
        <p>{{
          marketing:"Visit our Marketing homepage to see how search, paid campaigns and brand design work together, from the first time someone finds you to the day they buy.",
          talent:"Visit our Talent homepage to compare contract staffing, permanent hiring and recruitment outsourcing. See which approach fits the work and how long you need the team.",
          technology:"Visit our Technology homepage to explore how FyerX connects enterprise platforms, builds data pipelines and helps teams move applications to the cloud."
        }[division]}</p>
        <a href={"/"+division}>Visit FyerX {team} <ArrowUpRight/></a>
      </div>
    </div>
  </section>;
}

type Selection = [string[], Dispatch<SetStateAction<string[]>>];
export const BriefContext = createContext<Selection>([[],()=>{}]);

export function BriefProvider({children}:{children:ReactNode}) {
  const selection = useState<string[]>([]);
  return <BriefContext.Provider value={selection}>{children}</BriefContext.Provider>;
}

export function Enquiry({division,title,choice}: {division:ServiceDivision; title:string; choice:string}) {
  const [selected] = useContext(BriefContext);
  return <section id="enquiry" className={s.split}>
    <div className={s.intro}>
      <small>Contact FyerX</small>
      <h2>{title}</h2>
      <p>{{
        marketing:"Tell us what you sell, who you want to reach and how you measure a good lead or sale.",
        technology:"Tell us which systems you use, what needs to change and any dates we should plan around.",
        talent:"Include the role, working arrangement, target start date and the first assignment."
      }[division]}</p>
      {selected.map(item=><strong key={item}><Check/>{item}</strong>)}
      <a href="#brief">{selected.length ? "Edit deliverables" : "Choose deliverables"} ↑</a>
    </div>
    <div className={s.form}>
      <ContactEnquiryForm formKey={division} initialChoice={choice} serviceBrief={[title,...selected].join(" — ")}
        nameGridClassName="grid grid-cols-1 gap-3 sm:grid-cols-2" submitLabel="Send enquiry"/>
    </div>
  </section>;
}
