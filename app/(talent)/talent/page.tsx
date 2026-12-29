import { BrandLogo } from "@/components/ui/BrandLogo";
import { HiringTimeline, Fields } from "@/components/sections/division/Signals";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PublicImage as Image } from "@/components/ui/PublicImage";
import { Actions, Closing, Directory, divisionMetadata } from "@/components/sections/division/Shared";
import s from "@/components/sections/division/division.module.css";
import { TALENT_CASE_STUDIES } from "@/data/talent-case-studies";
import { StaffingLogos } from "@/app/(main)/network/Showcase";
import { Interview, Scorecard, OfferCheck } from "@/components/sections/division/Talent";

import {TalentDesk} from "@/components/sections/division/TalentDesk";
import c from "@/components/sections/division/Studio.module.css";
export const generateMetadata = () => divisionMetadata("talent");

const questions = [
  { q: "Can you support one specialist and a larger hiring programme?", a: "Yes. A targeted search works for one urgent vacancy. For repeat hiring across several teams, recruitment process outsourcing (RPO) gives hiring managers a shared intake, screening and reporting process." },
  { q: "Which technology roles do you screen?", a: "We cover ServiceNow, SAP, Salesforce, Oracle, Workday, software engineering, data, AI, cloud, DevOps, cybersecurity and QA. Include the module, release or architecture the person will own." },
  { q: "Can you help us plan a distributed team?", a: "Yes. We map who needs to meet in real time, which decisions can move across time zones and where a local lead is needed." },
  { q: "How do you support offshore hiring from India?", a: "We agree on working hours, meeting overlap, location, reporting lines and the proposed engagement model. We confirm these points with candidates before arranging interviews." },
  { q: "How do you handle leadership searches?", a: "Start with the decisions the leader will own, the team they will inherit and the first business priority. We use these criteria to map candidates and coordinate a confidential interview process." },
  { q: "What happens before onboarding?", a: "We reconfirm the offer or assignment terms, notice period and expected start date. We agree on any consent-based verification with your team and identify who will arrange equipment and access." }
];

export default function TalentPage() {
  return <div className={s.division + " " + s.talent}>
    <section className={s.wrap + " " + s.people}>
      <div>
        <div className={s.eyebrow}>Global workforce solutions</div>
        <h1>Build your technology team <em>across borders.</em></h1>
        <p>FyerX connects companies in the US, UK and Europe with technology specialists in India. Hire a cloud architect, bring together an SAP migration team or put a dedicated recruitment team behind your next expansion.</p>
        <Actions primary="Share a role" secondary="Browse talent" href="/network" />
      </div>
      <div className={s.portraits} aria-hidden="true">
        {[1,2,3,4].map(i => <div key={i}>{[0,1].map(copy =>
          <Image key={copy} priority={copy === 0} src={"/Talent-" + i + ".webp"} alt="" width={640} height={5232} sizes="(max-width:850px) 23vw, 160px" />)}</div>)}
      </div>
    </section>
    <StaffingLogos />
    <section className={s.wrap+" "+s.editorial}>
      <div><div className={s.eyebrow}>Role definition</div><h2>Start with the first assignment</h2>
        <p>“Senior developer” leaves room for guesswork. “Move approvals from email into ServiceNow before quarter close” gives the interviewer a workflow to explore.</p>
        <p>We agree on what the hire must own, what the team can teach and which decisions need a manager.</p>
        <Link href="#contact" className={s.more}>Discuss a vacancy <ArrowRight /></Link>
      </div>
      <figure className={s.artwork}><Image src="/studio-5.webp" width={1152} height={768} alt="Architect walking a colleague through a design" unoptimized /></figure>
    </section>
    <TalentDesk />
    <Fields page="talent" />
    <section className={s.guides}><div className={s.wrap}>
      <div className={s.eyebrow}>Hiring guides</div><h2>Choose the right technical profile</h2>
      <div>{[
        ["ServiceNow developers","Workflow design and integrations","servicenow-developers"],
        ["SAP consultants","Functional ownership and cutover","sap-consultants"],
        ["Salesforce developers","Apex, automation and CRM data","salesforce-developers"],
        ["Data engineers","Pipeline reliability and reconciliation","data-engineers"],
        ["Cloud architects","Identity, resilience and cost","cloud-architects"],
        ["Generative AI engineers","Retrieval and model evaluation","generative-ai-engineers"]
      ].map(([role,focus,slug])=><Link href={"/hire/"+slug} key={slug}><b><BrandLogo label={role} size={28} gap={9}/>{role}</b><span>{focus}</span><ArrowUpRight /></Link>)}</div>
    </div></section>
    <Interview />
    <Scorecard />
    <section className={s.wrap + " " + s.editorial}>
      <HiringTimeline />
      <div>
        <div className={s.eyebrow}>Recruitment process outsourcing</div>
        <h2>Find the delay in your hiring process.</h2>
        <p>Select a milestone to see the elapsed time in this example. We track how long candidates spend at each stage and separate sourcing gaps from interview delays, compensation mismatches and offer withdrawals.</p>
        <Link className={s.more} href="/talent/services/rpo/end-to-end-rpo">Explore RPO <ArrowRight /></Link>
      </div>
    </section>
    <OfferCheck />
    <section className={c.green}><div className={c.frame}><small>Recruitment case studies</small><h2>Three searches. Three different mandates.</h2>
      {TALENT_CASE_STUDIES.slice(0,3).map((study,i)=><Link className={c.row} key={study.slug} href={"/talent/case-studies/"+study.slug}><div><small>{study.clientName}</small><h3>{["6 ServiceNow profiles submitted","7 Salesforce specialists deployed","5 SAP specialists shortlisted"][i]}</h3></div><ArrowUpRight /></Link>)}
      <Link href="/talent/case-studies">All recruitment case studies ↗</Link></div></section>
    <section className={s.wrap + " " + s.editorial}>
      <div>
        <div className={s.eyebrow}>Offshore staffing</div><h2>One team across time zones</h2>
        <p>For US, UK and European teams hiring in India, define which decisions need live overlap. Move routine updates into a written handover and reserve shared hours for design reviews, incidents and blockers.</p>
        <Actions primary="Plan offshore hiring" secondary="Estimate staffing costs" href="/offshore-staffing/cost-calculator" />
      </div>
      <div className={s.clocks}>{["Bengaluru","London","New York"].map((city,i) =>
        <div key={city}><span>{city}</span><b>{["18:30","13:00","08:00"][i]}</b></div>)}
        <small>Example meeting time · January, standard time</small>
      </div>
    </section>
    <section className={c.frame}><small>Onboarding across time zones</small><h2>Plan the first handover.</h2><div className={c.split}><div><h3>Before the start date</h3><p>Name a reviewer in each location. Arrange access to a test environment and choose one task both teams can verify together.</p></div><div><h3>At the first review</h3><p>Ask the new hire to walk the receiving team through a change. Can the next shift reproduce the result, spot a failure and roll it back?</p></div></div></section>
    <Directory division="talent" title="Recruitment and staffing services" />
    <Closing division="talent" heading="Before you open a role" questions={questions} brief="Who does your team need next?">
      <p>Include the first deliverable, essential skills, location, working hours and target start date.</p>
      <a className={s.more} href="https://fyerx.zohorecruit.in/jobs/Careers">Looking for work? Browse openings <ArrowUpRight /></a>
    </Closing>
  </div>;
}
