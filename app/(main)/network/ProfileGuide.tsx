import {roles, findRole} from "@/lib/network/roles";
import type {Filters} from "@/lib/network/store";
import {roleDecisions} from "@/data/hiring-decisions";
import {Comparison} from "../hire/BuyerGuide";
import {Readiness} from "../hire/Readiness";

export function ProfileGuide({filters}: {filters:Filters}) {
  const query=filters.q?.trim().toLowerCase();
  const matches=query ? roles.filter(role=>
    [role.specialty,role.title,...role.skills,...role.technologies].some(skill=>skill.toLowerCase()===query)
  ) : [];
  const role=findRole(filters.role ?? "") ?? (matches.length===1 ? matches[0] : undefined);
  const city=filters.city?.trim().toLowerCase();
  const local=city==="chennai" ? "Chennai" : city==="bangalore"||city==="bengaluru" ? "Bangalore" : "";
  const guide=role && roleDecisions[role.slug];
  const shared=!role && matches.length>1;
  const skill=shared && matches[0].skills.concat(matches[0].technologies).find(name=>name.toLowerCase()===query);
  const location=filters.city;
  const timing=filters.availability;
  const experience=filters.years;
  const question=role ? "How do you compare "+role.title+" in India?"
    : skill ? "Which "+skill+" experience fits your project?"
    : location ? "Which roles need someone on site"+(local?" in "+local:"")+"?"
    : timing ? "How soon can an IT contractor start work?"
    : experience ? "How much experience does a senior developer need?"
    : "How do you shortlist IT consultants in India?";
  return <>
    <Comparison heading={question}
      choices={role&&guide ? ["Project experience",role.delivery,"Technical interview",guide.test]
        :skill ? [matches[0].specialty,matches[0].delivery,matches[1].specialty,matches[1].delivery]
        :location ? ["On-site assignments","For hardware rollouts and restricted environments, confirm the office address, travel time and required days before booking interviews.",
          "Remote delivery","For cloud and application work, check secure access, support hours and who can approve a production release."]
        :timing ? ["Immediate joiners","Check whether the specialist has been released and can attend induction. Reserve equipment and access before setting a first delivery date.",
          "Candidates serving notice","Confirm the last working day and any time needed to relocate. For a critical release, arrange interim cover for the gap."]
        :experience ? ["Individual contributor","Look for an engineer who can trace a production issue across services and explain the fix in a code review.",
          "Technical lead","Ask for a design decision they delegated, the risk they kept and the way they checked the outcome."]
        :["Match the work","A developer who built a new ServiceNow catalogue may have little experience repairing CMDB records. Compare the module, the scale of the work and the change each person owned.",
          "Check the working arrangement","For contract staffing in Chennai or Bangalore, compare office days and notice periods. For offshore work, compare the hours each person can share with your team."]}
      href={role?"/hire/"+role.slug:skill?"/hire/"+matches[0].slug:local?"/staffing-agency-in-"+local.toLowerCase():"/offshore-staffing/contract-staffing"}
      label={role?"Hiring guide for "+role.title:skill?"Hiring guide for "+matches[0].title:local?"IT staffing in "+local:"Explore IT contract staffing"}/>
    <Readiness heading="What should you confirm before requesting introductions?"
      checks={[
        role ? "Identify the "+role.specialty+" project you want each person to walk through." : skill ? "Ask how the candidate used "+skill+" and which parts they personally delivered." : "Pick one recent project per profile that matches your first milestone.",
        location ? "Check the office location, commute and weekly attendance requirement." : "Record the working hours your team needs for reviews and support.",
        timing ? "Check that the release date leaves time for onboarding before your deadline." : "Send your target start date and ask FyerX to confirm each person’s notice period."
      ]}
      href="#directory" label="Return to the shortlist filters"/>
  </>;
}
