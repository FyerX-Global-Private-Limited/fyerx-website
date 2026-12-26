import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { roles, findRole } from "@/lib/network/roles";
import { directory } from "@/lib/network/store";
import { Cards } from "../../network/Cards";
import { Shortlist } from "../../network/Shortlist";
import s from "../../network/network.module.css";

export const dynamic = "force-dynamic";
type Props = {params:Promise<{role:string}>};
export async function generateMetadata({params}:Props) {
  const role = findRole((await params).role);
  if (!role) notFound();
  return {title:"Hire "+role.title+" in India | FyerX Talent", description:role.brief,alternates:{canonical:"/hire/"+role.slug}};
}

export default async function Hire({params}:Props) {
  const role = findRole((await params).role);
  if (!role) notFound();
  const {profiles} = directory({role:role.slug},false,6);
  return <div className={s.network}>
    <header className={s.hero}><div className={s.wrap}>
      <Link prefetch={false} className={s.kicker} href="/network">FYERX TALENT NETWORK &nbsp; / &nbsp; {role.specialty}</Link>
      <h1>Hire {role.title} <em>in India</em></h1>
      <p>{role.brief}</p>
      <Link prefetch={false} className={s.primary} href="/contact?form=talent">Discuss your role <ArrowRight size={18}/></Link>
    </div></header>
    <div className={s.wrap}>
      <div className={s.line}><h2>{role.specialty} profiles</h2><Shortlist/></div>
      <Cards profiles={profiles}/>
      <Link prefetch={false} href={"/network?role="+role.slug}>Search the network →</Link>
      <section className={s.guide}>
        <div><span className={s.kicker}>PROJECT EXAMPLE</span><h2>{role.project}</h2>
          <div className={s.tags}>{role.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
        </div>
        <div><h3>What to look for</h3><p>{role.delivery}</p><h3>How to narrow the search</h3><p>{role.choice}</p></div>
      </section>
      <aside className={s.empty}><span className={s.kicker}>AN INTERVIEW QUESTION TO TRY</span>
        <h2>{role.question}</h2><p>{role.evidence}</p>
      </aside>
      <section className={s.guide}>
        <h2>Hiring through FyerX</h2>
        <div>
          <details open><summary>What should I share with a recruiter?</summary><p>Start with the first deliverable, the skills you need from day one and the interview process. For {role.specialty}, tell us where your current team needs support and which parts of the project the new hire will own.</p></details>
          <details><summary>Can I hire for an offshore team?</summary><p>Yes. Share the hours of overlap you need in your time zone, who will review work and how the team will access your systems. We’ll check those arrangements with candidates based in India.</p></details>
          <details><summary>What happens after I shortlist someone?</summary><p>Send your brief with a verified work email. FyerX checks interest, notice period and working arrangements before arranging an introduction. You can also discuss permanent hiring or a contract assignment with us.</p></details>
        </div>
      </section>
      <h2>Explore other roles</h2>
      <div className={s.links}>{roles.filter(r=>r.slug!==role.slug).map(r=><Link prefetch={false} key={r.slug} href={"/hire/"+r.slug}>Hire {r.title} →</Link>)}</div>
    </div>
  </div>;
}