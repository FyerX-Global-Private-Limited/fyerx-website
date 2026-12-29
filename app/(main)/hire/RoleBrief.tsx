"use client";

import {useState} from "react";
import {Copy, Check} from "lucide-react";
import h from "./HiringHero.module.css";

const formats = [
  ["Platform", "Platform ownership", "Who will own the platform after the first release?"],
  ["Project", "Project delivery", "Which milestone ends the project, and who accepts the handover?"],
  ["Expansion", "Team expansion", "Which skills will the next phase require?"]
];

export function RoleBrief({title, project, skills}:{title:string;project:string;skills:string[]}) {
  const [model,setModel] = useState(0);
  const [notes,setNotes] = useState("First assignment: "+project+"\nSkills: "+skills.join(", ")+"\nLocation and hours: \nStart date: \nBudget: ");
  const [status,report] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(title+" — "+formats[model][1]+"\n"+notes);
      report("Copied");
    } catch {
      report("Select the text above to copy it manually.");
    }
  }

  return <section id="role-brief" className={h.brief}>
    <div>
      <span>Role planning</span>
      <h2>How will you engage your {title}?</h2>
      <div className={h.models}>{formats.map(([name],i)=>
        <button key={name} aria-pressed={model===i} onClick={()=>{setModel(i);report("");}}>{name}</button>)}</div>
      <p key={model} aria-live="polite">{formats[model][2]}</p>
    </div>
    <div>
      <label htmlFor="role-notes">{formats[model][1]} · Edit your brief</label>
      <textarea id="role-notes" value={notes} onChange={event=>{setNotes(event.target.value);report("");}}/>
      <div className={h.models}>
        <button onClick={copy}>{status==="Copied"?<Check size={17}/>:<Copy size={17}/>}Copy brief</button>
        <a href="/contact?form=talent">Talk to a recruiter ↗</a>
        <small role="status">{status}</small>
      </div>
    </div>
  </section>;
}
