import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, CalendarCheck, ClipboardList,
  CodeXml, MessagesSquare, SearchCheck, Waypoints } from "lucide-react";
import { roles, findRole } from "@/lib/network/roles";
import { listings, isNetworkPreview } from "@/lib/network/preview";
import { TALENT_CASE_STUDIES } from "@/data/talent-case-studies";
import { Cards } from "../../network/Cards";
import { Shortlist } from "../../network/Shortlist";
import s from "../../network/network.module.css";

export const dynamic = "force-dynamic";
type Props = {params:Promise<{role:string}>};
export async function generateMetadata({params}:Props) {
  const role = findRole((await params).role);
  if (!role) notFound();
  return {
    title:"Hire "+role.title+" in India | FyerX Talent", description:role.brief,
    alternates:{canonical:"/hire/"+role.slug}, robots:{index:!await isNetworkPreview()}
  };
}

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
  }).slice(0,3);
  return <div className={s.network}>
    <header className={s.roleHero}>
      <div className={s.wrap}>
        <div className={s.intro}>
          <Link href="/network" className={s.kicker}>FyerX Talent Network ↗</Link>
          <h1>Hire {displayTitle} <em>in India</em></h1>
          <p>{role.brief}</p>
          <div className={s.actions}>
            <Link className={s.primary} href="/contact?form=talent">Discuss your role <ArrowRight size={17}/></Link>
            <a href="#profiles">Browse profiles ↓</a>
          </div>
        </div>
        <div className={s.interview}>
          <Image priority unoptimized src="/network/expert.webp" width={1000} height={667} alt=""/>
          <span><CodeXml/>{role.skills[0]}</span>
          <span><Waypoints/>{role.skills[1]}</span>
          <span><BriefcaseBusiness/>{role.specialty}</span>
        </div>
      </div>
    </header>
    <section className={s.wrap} id="profiles">
      <div className={s.line}><h2>Meet {role.title}</h2><Shortlist/></div>
      {demo && <div className={s.notice}>Staging preview · All profiles and portraits are fictional.</div>}
      <Cards profiles={profiles}/>
      <Link href={directory}>Search the network <ArrowRight size={17}/></Link>
    </section>
    <section className={s.white}>
      <div className={s.wrap}>
        <div className={s.guide}>
          <div><span className={s.kicker}>Skills to look for</span><h2>What will your hire own?</h2><p>{role.choice}</p></div>
          <div className={s.skillLinks}>{role.skills.map(skill=>
            <Link key={skill} href={"/network?q="+encodeURIComponent(skill)+"#directory"}>{skill}<ArrowUpRight size={17}/></Link>
          )}</div>
        </div>
        <div className={s.project}>
          <div><span className={s.kicker}>Project example</span><h2>{role.project}</h2><p>{role.delivery}</p></div>
          <div><span className={s.kicker}>Ask in the interview</span><h3>{role.question}</h3><p>{role.evidence}</p></div>
        </div>
      </div>
    </section>
    <section className={s.wrap}>
      <h2>How to hire {role.title} through FyerX</h2>
      <div className={s.steps}>{steps.map(([Icon,title,copy])=>
        <article key={title}><Icon size={30}/><h3>{title}</h3><p>{copy}</p></article>
      )}</div>
      <div className={s.guide}>
        <div><span className={s.kicker}>Working arrangements</span><h2>One hire or an offshore team?</h2></div>
        <div>
          <h3>Permanent hiring</h3><p>Choose this when the person will own {role.specialty} work beyond the first release. FyerX can coordinate sourcing, interviews, offer discussions and joining dates.</p>
          <h3>Contract staffing</h3><p>For a milestone like “{role.project}”, define the handover, expected duration and support window before interviews begin.</p>
          <h3>Offshore staffing in India</h3><p>Share your team’s time zone and review schedule. We’ll check overlap with candidates in India and agree on who manages day-to-day delivery.</p>
        </div>
      </div>
    </section>
    <section className={s.white}><div className={s.wrap}>
      <div className={s.line}><h2>FyerX staffing case studies</h2><Link href="/talent/case-studies">All case studies ↗</Link></div>
      <div className={s.grid}>{examples.map(study=>
        <article key={study.slug}><h3>{study.title}</h3><p>{study.summary}</p>
          <Link href={"/talent/case-studies/"+study.slug}>Read case study <ArrowRight size={16}/></Link>
        </article>)}</div>
      <div className={s.guide}>
        <h2>Frequently asked questions</h2>
        <div>
          <details open><summary>What should I include in the role brief?</summary><p>Describe one real deliverable, the team’s current tools and the decisions the new hire can make independently. Specify which skills, such as {role.skills.slice(0,3).join(", ")}, are essential on day one.</p></details>
          <details><summary>How can I evaluate hands-on experience?</summary><p>Give the candidate a small design problem based on your product. Ask “{role.question}” Then change one constraint and listen to how the proposed solution changes.</p></details>
          <details><summary>Can I interview {role.title} before committing?</summary><p>Yes. Shortlist profiles and share your brief. FyerX checks interest and availability, then coordinates a conversation with your technical lead.</p></details>
          <details><summary>What determines the cost?</summary><p>Seniority, contract length, location, shift overlap and specialist experience affect the quote. Share your budget range and engagement model so the recruiter can check fit before interviews.</p></details>
          <details><summary>Can someone start immediately?</summary><p>Filter by availability and tell us your deadline. Your recruiter will reconfirm the notice period and joining date with each candidate.</p></details>
          <details><summary>What if I need a combination of skills?</summary><p>Send your must-have skills in one brief. For example, tell us if the same person must own both {role.skills[0]} and {role.skills[2]} or if your team can cover one of them.</p></details>
        </div>
      </div>
      <h2>Related hiring guides</h2>
      <div className={s.links}>{related.slice(0,6).map(r=><Link prefetch={false} key={r.slug} href={"/hire/"+r.slug}>Hire {r.title} →</Link>)}</div>
      <div className={s.banner}><h2>Ready to hire {role.title}?</h2><Link className={s.primary} href="/contact?form=talent">Share your brief <ArrowRight size={18}/></Link></div>
    </div></section>
  </div>;
}