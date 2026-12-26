import {offerings} from "@/data/offshore";
const photo = (slug:string) => "/offshore/"+(32+roles.findIndex(r=>r.slug===slug))+".webp";
import {Assessment,Questions,Guides} from "../../network/Guide";
import d from "../../network/details.module.css";
import {Results,SkillMap} from "../../network/Explore";
import {StaffingLogos, SearchBand, Stories, Reading} from "../../network/Showcase";
import {BadgeCheck, Briefcase, CalendarDays, Clock, FileSearch, Globe, MessagesSquare as Conversation, Users} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, CalendarCheck, ClipboardList,
  CodeXml, MessagesSquare, SearchCheck, Waypoints } from "lucide-react";
import { roles, findRole } from "@/lib/network/roles";
import { listings, isNetworkPreview } from "@/lib/network/preview";
import { TALENT_CASE_STUDIES } from "@/data/talent-case-studies";
import { Cards, Portrait } from "../../network/Cards";
import { Shortlist } from "../../network/Shortlist";
import s from "../../network/network.module.css";

export const dynamic = "force-dynamic";
type Props = {params:Promise<{role:string}>};
export async function generateMetadata({params}:Props) {
  const role = findRole((await params).role);
  if (!role) notFound();
  return {
    title:"Hire "+role.title+" in India | FyerX Talent", description:role.brief,
    openGraph:{title:"Hire "+role.title+" in India | FyerX",description:role.brief,images:["https://fyerx.com"+photo(role.slug)]},
    alternates:{canonical:"/hire/"+role.slug}, robots:{index:!await isNetworkPreview()}
  };
}

const benefits = [
  [FileSearch,"Project screening","Compare work delivered on a similar release."],
  [BadgeCheck,"Skills review","Ask which modules each person built or configured."],
  [Briefcase,"Flexible contracts","Hire for a defined project or a permanent role."],
  [Globe,"Offshore teams","Build a team in India around your delivery hours."],
  [Clock,"Notice periods","Check the last working day before planning a start."],
  [Conversation,"Interview support","Coordinate technical rounds and collect feedback."],
  [Users,"Team planning","Split responsibilities between specialists and leads."],
  [CalendarDays,"Joining support","Agree the start date and onboarding steps."]
] as const;

const steps = [
  [ClipboardList,"Define the assignment","Tell us what needs to ship, your budget, working hours and preferred start date."],
  [SearchCheck,"Review the shortlist","Compare examples of work, hands-on experience and notice periods with your recruiter."],
  [MessagesSquare,"Meet the candidates","Walk through a project together. Ask what each person built and how they handled setbacks."],
  [CalendarCheck,"Plan the start","Agree on the engagement, reporting lead, access and the first milestone with FyerX."]
] as const;

export default async function Hire({params}:Props) {
  const role = findRole((await params).role);
  if (!role) notFound();
  const {profiles,demo} = await listings({role:role.slug},6);
  const displayTitle = role.title.replace(/(^| )([a-z])/g, letter=>letter.toUpperCase());
  const directory = "/network?role="+role.slug+"#directory";
  const related = roles.filter(r=>r.slug!==role.slug).sort((a,b)=>{
    const overlap = (skills:string[])=>skills.filter(skill=>role.skills.includes(skill)).length;
    return overlap(b.skills)-overlap(a.skills);
  });
  const examples = [...TALENT_CASE_STUDIES].sort((a,b)=>{
    const match = (title:string)=>Number(title.toLowerCase().includes(role.specialty.split(" ")[0].toLowerCase()));
    return match(b.title)-match(a.title);
  });
  const study=examples[0];
  const technologies=[...new Set([...role.skills,...role.technologies])];
  const dataScience=role.slug==="data-scientists";
  const advice=<>
    <details open><summary>What experience matters for this project?</summary><p>{role.choice}</p><p>Ask for an example from a recent release. Have the candidate sketch the starting point, the change they owned and how they checked it after deployment.</p></details>
    <details><summary>Permanent, contract or offshore staffing?</summary><p>For ongoing ownership of {role.specialty}, consider permanent hiring. For a milestone like “{role.project}”, a contract can cover implementation and handover. For offshore staffing, decide who reviews work and when both teams will be online.</p></details>
    <details><summary>How should the panel compare candidates?</summary><p>Use the same assignment across interviews. Record who identified the main failure mode, who explained a trade-off and who could show how the team measured success. Compare your notes before discussing seniority.</p></details>
    <details><summary>Planning the first month</summary><p>Set up access to {role.skills[0]} and arrange a walkthrough with the current owner. Choose a small change that can be tested independently. By the first review, ask for a demonstration and a written plan for the next milestone.</p></details>
  </>;
  const questions=<>
    <details open><summary>What should I include in the role brief?</summary><p>Describe one real deliverable, the team’s current tools and the decisions the new hire can make independently. Specify which skills, such as {role.skills.slice(0,3).join(", ")}, are essential on day one.</p></details>
    <details><summary>How can I evaluate hands-on experience?</summary><p>Give the candidate a small design problem based on your product. Ask “{role.question}” Then change one constraint and listen to how the proposed solution changes.</p></details>
    <details><summary>Can I interview {role.title} before committing?</summary><p>Yes. Shortlist profiles and share your brief. FyerX checks interest and availability, then coordinates a conversation with your technical lead.</p></details>
    <details><summary>What determines the cost?</summary><p>Seniority, contract length, location, shift overlap and specialist experience affect the quote. Share your budget range and engagement model so the recruiter can check fit before interviews.</p></details>
    <details><summary>Can someone start immediately?</summary><p>Filter by availability and tell us your deadline. Your recruiter will reconfirm the notice period and joining date with each candidate.</p></details>
    <details><summary>What if I need a combination of skills?</summary><p>Send your must-have skills in one brief. For example, tell us if the same person must own both {role.skills[0]} and {role.skills[2]} or if your team can cover one of them.</p></details>
    <details><summary>Can we hire remotely from outside India?</summary><p>Yes. Include your time zone, required overlap and any limits on remote access so the recruiter can discuss those with candidates in India.</p></details>
    <details><summary>Can you source people for an onsite team?</summary><p>Share the office location, days onsite and relocation deadline. We check travel and relocation preferences before arranging interviews.</p></details>
    <details><summary>How do I shortlist multiple profiles?</summary><p>Use the shortlist control on each card. Open your shortlist to check your selection and share the requirement with FyerX.</p></details>
    <details><summary>What if my technology is missing?</summary><p>Send the product version, related tools and task through Staffing Enquiry. Our recruiters can search beyond the public directory.</p></details>
    <details><summary>How do we assess seniority?</summary><p>Ask who made design decisions, what broke in production and who owned recovery. For leads, ask how they reviewed other people’s work.</p></details>
    <details><summary>Can I request a practical assessment?</summary><p>Share a short exercise using synthetic data, agree the time limit and tell the recruiter what the reviewers will score.</p></details>
    <details><summary>When will I receive a shortlist?</summary><p>FyerX can estimate timing once the budget, specialist skills and location are clear. A rare combination or a fixed start date can extend the search.</p></details>
    <details><summary>How do we handle a project handover?</summary><p>Include documentation, a walkthrough and a named owner for open issues in the assignment before the contract starts.</p></details>
  </>;
  return <div className={[s.network,s.studio,s.pilot].join(" ")}>
    <header className={s.roleHero}>
      <div className={s.wrap}>
        <div className={s.intro}>
          <Link href="/network" className={s.kicker}>FyerX Talent Network ↗</Link>
          <h1>Hire {displayTitle} <em>in India</em></h1>
          <p>{dataScience?"Find people who can forecast demand, test a product change or put a model into production. Compare their projects and choose who to interview.":role.brief}</p>
          <div className={s.actions}>
            <Link className={s.primary} href="/contact?form=talent">Discuss your role <ArrowRight size={17}/></Link>
            <a href="#profiles">{profiles.length?"Browse profiles ↓":"Request a shortlist ↓"}</a>
          </div>
        </div>
        <div className={s.interview}>
          <div className={s.chart} aria-hidden="true">{[28,46,33,55,71,58,86,98].map(height=><i key={height} style={{height:height+"%"}}/>)}</div>
          <Image priority unoptimized src={photo(role.slug)} width={768} height={768} style={{objectFit:"cover",objectPosition:"50% 32%"}} alt=""/>
          <div className={s.review}><b>Interview focus</b>{role.skills.slice(0,3).map(skill=><div key={skill}><BadgeCheck size={14}/>{skill}</div>)}</div>
          <span><CodeXml/>{role.skills[0]}</span>
          <span><Waypoints/>{role.skills[1]}</span>
          <span><BriefcaseBusiness/>{role.specialty}</span>
        </div>
      </div>
      <a href={"/talent/case-studies/"+study.slug} className={d.signal}>
        <strong>{study.clientName} <ArrowRight size={19}/><small>{study.title}</small></strong>
        {study.metrics.slice(0,3).map((metric,i)=><div key={metric.label}>
          <span aria-hidden="true" data-count={!metric.value.includes("%")} style={{"--ratio":parseFloat(metric.value)+"%"} as React.CSSProperties}>
            {i===2&&!metric.value.includes("%")&&<Briefcase size={24}/>}
            {i!==2&&Array.from({length:parseInt(metric.value)},(_,j)=><i key={j} style={{animationDelay:j*65+"ms"}}/>)}
          </span>
          <b>{metric.value.replace(" business days","")}</b>
          <small>{i===1?"Business days "+metric.label.toLowerCase():metric.label}</small>
        </div>)}
      </a>
    </header>
    <StaffingLogos/>
    <section className={s.profiles} id="profiles">
      <div className={s.line}><h2>{profiles.length?"Recently added ":"Find "}{role.title}</h2>{profiles.length>0&&<Shortlist/>}</div>
      {demo && <div className={s.notice}>Staging preview · All profiles and portraits are fictional.</div>}
      <Cards profiles={profiles} compact/>
      {profiles.length>0&&<Link className={s.primary} href={directory}>See more profiles <ArrowRight size={17}/></Link>}
    </section>
    <SearchBand/>
    <SkillMap role={role}/>
    <section className={s.white}><div className={s.wrap}>
      <h2>Hire {role.title} in four steps</h2>
      <div className={s.steps}>{steps.map(([Icon,title,copy])=>
        <article key={title}><Icon size={30}/><h3>{title}</h3><p>{copy}</p></article>
      )}</div>
      <h2>Why hire through FyerX?</h2>
      <div className={s.reasons}>{benefits.map(([Icon,title,copy])=>
        <div key={title}><Icon/><h3>{title}</h3><p>{copy}</p></div>)}</div>
      <section className={d.skills}>
        <div><h2>Skills to look for in {role.title}</h2>
          <div className={d.faces}>{profiles.map(profile=><Portrait key={profile.id} profile={profile}/>)}</div>
          {profiles.length?<a href="#profiles">Meet the {role.title} <ArrowRight size={18}/></a>:<Link href="/contact?form=talent">Request a shortlist <ArrowRight size={18}/></Link>}
        </div>
        <div>{technologies.map(skill=><a key={skill} href={"/network?q="+encodeURIComponent(skill)+"#directory"}>{skill}</a>)}</div>
      </section>
    </div></section>
    <div className={s.band}><div className={s.wrap}><h3>Start your search for {role.title}</h3><Link className={s.primary} href="/contact?form=talent">Discuss your role →</Link></div></div>
    <Stories demo={demo}/>
    <Results items={examples}/>
    <Reading/>
    <Assessment role={role}>{advice}</Assessment>
      <Questions>{questions.props.children}</Questions>
      <Link className={s.primary} href={offerings.find(p=>p.role===role.slug)?.path ?? "/offshore-staffing"}>Plan an offshore team <ArrowRight size={17}/></Link>
      <Guides roles={related.map(({slug,title})=>({slug,title}))}/>
      <section className={d.finish}><h2>Ready to hire <em>{role.title}?</em></h2>
        <Link href="/contact?form=talent">Share your brief <ArrowRight/></Link>
      </section>
  </div>;
}
