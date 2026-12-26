"use client";

import Image from "next/image";
import { useState } from "react";
import type { RecordDetails } from "@/lib/network/store";
import { roles } from "@/lib/network/roles";
import { saveProfile } from "./actions";

export default function ProfileForm({ record, owner }: { record?: RecordDetails; owner: boolean }) {
  const [skills,setSkills] = useState(record?.skills || "");
  const [years,setYears] = useState(record ? String(record.years) : "");
  const [error,setError] = useState("");
  const [note,setNote] = useState("");
  function suggest(text: string) {
    const found = [...new Set(roles.flatMap(role => role.skills))]
      .filter(skill => text.toLowerCase().includes(skill.toLowerCase()));
    const experience = text.match(/(\d{1,2}(?:\.\d)?)\+?\s*(?:years?|yrs?)\b/i);
    if (experience && !years) setYears(experience[1]);
    setSkills([...new Set([...skills.split(",").map(s=>s.trim()).filter(Boolean), ...found])].join(", "));
    setNote("Found "+found.length+" skill matches. Review all fields before saving.");
  }
  return <form action={saveProfile} className="grid gap-4 sm:grid-cols-2" onSubmit={event=>{
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
    if (button?.value === "withdraw") {
      if (!confirm("Remove this profile, photo and consent reference permanently?")) event.preventDefault();
      return;
    }
    const data = new FormData(event.currentTarget);
    const file = data.get("photo");
    let problem = "";
    if (file instanceof File && file.size && (file.size > 800000 || !data.has("photoConsent"))) {
      problem = "Check the file size and confirm permission to use the portrait.";
    }
    if (button?.value === "publish" && (!data.has("approval") || !String(data.get("project")).trim() ||
        !String(data.get("consent")).trim() || String(data.get("expires")) < new Date().toISOString().slice(0,10))) {
      problem = "Add a project highlight, consent reference and valid end date, then confirm approval.";
    }
    if (problem) {
      event.preventDefault();
      setError(problem);
    }
  }}>
    <input type="hidden" name="id" value={record?.id || ""}/>
    <input type="hidden" name="version" value={record?.version || 0}/>
    <details className="col-span-full">
      <summary>Suggest skills and experience from résumé text</summary>
      <textarea placeholder="Paste résumé text here. Processed only in this browser." onChange={event=>setNote(event.target.value ? "Ready to scan" : "")}/>
      <button type="button" onClick={event=>{
        const input = event.currentTarget.parentElement!.querySelector("textarea")!;
        suggest(input.value);
        input.value="";
      }}>Suggest fields</button> {note}
    </details>
    <label>First name and last initial<input name="name" defaultValue={record?.name} required pattern="[\p{L}\p{M}'\-]+ [\p{L}]\.?" placeholder="Asha R." maxLength={55}/></label>
    <label>Specialty<select name="role" required defaultValue={record?.role || ""}><option value="">Select a role</option>
      {roles.map(role=><option key={role.slug} value={role.slug}>{role.specialty}</option>)}</select></label>
    <label>Years of experience<input name="years" type="number" min="0" max="65" step="0.1" required value={years} onChange={e=>setYears(e.target.value)}/></label>
    <label>City<input name="city" required defaultValue={record?.city} maxLength={60}/></label>
    <label>Availability<select name="availability" defaultValue={record?.availability || "Ask FyerX"}>
      {["Immediate","Within 30 days","31–60 days","Over 60 days","Ask FyerX"].map(a=><option key={a}>{a}</option>)}</select></label>
    <label>Skills, comma separated<input name="skills" required maxLength={240} value={skills} onChange={e=>setSkills(e.target.value)}/></label>
    <label className="col-span-full">Public project highlights<textarea name="project" rows={4} maxLength={550} defaultValue={record?.project} placeholder="Describe what they built. Omit client names, links and contact details."/></label>
    <label className="col-span-full">Optional portrait · JPG, PNG or WebP up to 800 KB<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"/></label>
    {Boolean(record?.hasPhoto) && <div><Image unoptimized width="80" height="80" alt="Current portrait" src={"/network/photo/"+record?.id+"?staff=1"}/><label><input type="checkbox" name="removePhoto"/> Remove portrait</label></div>}
    <label className="col-span-full"><input type="checkbox" name="photoConsent"/> Candidate approved this new portrait for public use</label>
    <label>Private consent reference<input name="consent" defaultValue={record?.consent} placeholder="Record ID and consent date" maxLength={160}/></label>
    <label>Show through (UTC)<input type="date" name="expires" defaultValue={record?.expires}/></label>
    {owner && <>
      <label className="col-span-full"><input type="checkbox" name="featured" defaultChecked={Boolean(record?.featured)}/> Feature on homepage</label>
      <label className="col-span-full"><input type="checkbox" name="approval"/> I reviewed the profile and confirmed consent for all public fields and any portrait.</label>
    </>}
    {error && <p role="alert" className="col-span-full text-red-800">{error}</p>}
    <div className="col-span-full flex gap-2 flex-wrap">
      <button name="action" value="draft">{record?.live ? "Unpublish and save draft" : "Save draft"}</button>
      {owner && <button name="action" value="publish">Approve and publish</button>}
      {owner && record && <button formNoValidate name="action" value="withdraw">Remove permanently</button>}
    </div>
  </form>;
}