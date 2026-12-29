type Decision = {
  heading:string;
  choices:[string,string,string,string];
  review:string;
  checks:[string,string,string];
};

export const staffingDecisions:Record<string,Decision> = {
  "/offshore-staffing": {
    heading:"Offshore IT staffing or software outsourcing?",
    choices:["Offshore IT staffing","Choose people in India to work alongside your engineers. You set the backlog, review code and direct the next release.","Outsourced delivery","Choose a delivery partner when you can define the outcome, acceptance tests and deadlines, and want the partner to manage the team."],
    review:"How much will an offshore IT team in India cost?",
    checks:["Multiply each role’s agreed hourly rate by its planned monthly hours.","Add onboarding, equipment and any overlap or support charges quoted separately.","Compare the first month and recurring months against the same release scope."]
  },
  "/offshore-staffing/permanent-recruitment":{
    heading:"When should you use a permanent recruitment agency?",
    choices:["Direct placement","Use a recruiter for a difficult search where the person will join your payroll and own a product or platform long term.","Contract to hire","Consider a paid assignment first if both sides need to assess a particular delivery responsibility before discussing an offer."],
    review:"What should a permanent placement fee cover?",
    checks:["Confirm which parts of annual compensation form the fee base.","Record when the fee is due and the agreed replacement terms.","Agree who verifies notice period, offer acceptance and joining date."]
  },
  "/offshore-staffing/contract-to-hire":{
    heading:"How does contract to hire work in India?",
    choices:["During the contract","Agree on pay, reporting lines and a piece of work the candidate can complete within the initial term.","At conversion","The hiring manager reviews the work with the candidate. A permanent move depends on an agreed offer, timing and conversion terms."],
    review:"How do you compare phased and direct hiring costs?",
    checks:["Total the contract hours up to the planned review.","Include any conversion fee and confirm when it changes.","Compare salary and benefits from the proposed payroll start date."]
  },
  "/offshore-staffing/contract-staffing":{
    heading:"Contract staffing or a fixed-price project?",
    choices:["Specialist support","Use a supplier-provided specialist when your team directs the work and approves time against a changing backlog.","Fixed scope","Consider milestone pricing when you can specify the deliverable, acceptance criteria and process for changes."],
    review:"What belongs in a contract staffing quote?",
    checks:["Specify the billing unit, minimum hours and contract end date.","Confirm how weekend cutovers and on-call hours are charged.","Name the timesheet approver and agree on the handover period."]
  },
  "/offshore-staffing/dedicated-development-teams":{
    heading:"Dedicated development team or individual contractors?",
    choices:["Dedicated team","Give a stable group responsibility for a product area when design, engineering and testing need to move together.","Individual contractors","Add a specialist to an established squad when your own lead can assign and review the work."],
    review:"Which roles should join a dedicated offshore team first?",
    checks:["Identify the person accountable for architecture and code review.","Choose engineers around the first feature rather than the entire roadmap.","Schedule quality engineering before the first release candidate."]
  },
  "/offshore-staffing/it-staff-augmentation":{
    heading:"IT staff augmentation or managed services?",
    choices:["Staff augmentation","Add capacity to your existing team when you have a technical lead, sprint plan and review process.","Managed services","Consider a managed provider for an ongoing function with measurable response times and clear service boundaries."],
    review:"How do you onboard an augmented engineer?",
    checks:["Assign a reviewer who has time for the first pull request.","Prepare repository, environment and issue-tracker permissions.","Pick a small production change with an agreed test and rollback plan."]
  },
  "/offshore-staffing/recruitment-process-outsourcing":{
    heading:"RPO or a recruitment agency for volume hiring?",
    choices:["Recruitment process outsourcing","Use RPO to manage recurring hiring across several teams, from intake and sourcing through interview coordination.","Placement agency","Use a focused search when a small number of hires need specialist sourcing and your team can run the interview process."],
    review:"How should you measure an RPO provider?",
    checks:["Track days from an approved brief to the first qualified shortlist.","Compare interview-to-offer rates by role and hiring manager.","Review accepted offers, actual starts and reasons for withdrawals."]
  },
  "/offshore-staffing/staffing-partners":{
    heading:"How do offshore recruitment partnerships work?",
    choices:["Sourcing partner","The recruiting partner identifies and screens candidates while your agency handles submission and the client relationship.","Staffing supplier","A supplier can also provide the contracted specialist. Agree on payroll, invoicing and reporting responsibilities before presenting anyone."],
    review:"What should two staffing agencies agree before submission?",
    checks:["Check whether the client permits an additional supplier.","Agree on candidate consent, representation and duplicate checks.","Confirm the rate, payment schedule and named contact for feedback."]
  },
  "/offshore-staffing/cost-calculator":{
    heading:"Hourly rates or a monthly offshore team budget?",
    choices:["Hourly estimate","For variable demand, multiply the expected hours for each specialist by the corresponding rate. Use a low and high case for uncertain work.","Monthly estimate","For a stable team, compare the monthly fee with included capacity, holidays, leave cover and how additional hours are billed."],
    review:"Which offshore development costs are easy to miss?",
    checks:["Separate one-time setup from recurring seat costs.","Check which software, equipment and cloud environments are included.","Use the same currency and period when comparing supplier quotes."]
  },
  "/offshore-staffing/team-builder":{
    heading:"How many developers do you need for an offshore team?",
    choices:["One delivery stream","Start with the people needed to build, review and test a single feature. One specialist can cover more than one task if the schedule allows.","Parallel delivery","Add another stream when the work can proceed independently and someone can review both outputs without blocking release."],
    review:"Is the proposed team large enough for the first milestone?",
    checks:["Assign each backlog item to one accountable owner.","Reserve capacity for reviews, integration tests and defect fixes.","Identify any specialist whose absence would stop both workstreams."]
  },
  "/us/offshore-it-staffing":{
    heading:"Offshore IT staffing services for US companies",
    choices:["Recruit an individual","If your US team already owns delivery, use offshore IT recruitment to find a specialist in India. Specify who reviews code and how much Eastern or Pacific overlap the position needs.","Hire an offshore IT team","If a consultancy needs a second delivery stream, agree on a technical lead, engineering capacity and testing cover. Keep a named US contact for client decisions."],
    review:"How do you compare offshore IT staffing firms in the USA?",
    checks:["Ask each supplier who employs the team in India and who manages daily delivery.","Compare USD rates for the same hours, support window and seniority.","Check whether the end client permits offshore access and how work passes back to the US team."]
  },
  "/uk/offshore-it-staffing":{
    heading:"How can a UK product team hire developers in India?",
    choices:["Extend a London squad","Assign an engineer to the UK backlog when your lead can review changes during the shared working window.","Run a separate workstream","Give a team in India a testable feature boundary when UK reviewers need a complete build before the morning product meeting."],
    review:"What should a UK offshore staffing brief include?",
    checks:["Specify overlap in UK local time, including clock changes.","List the build evidence needed before the London review.","Agree who can approve a release after the India team signs off."]
  },
  "/au/offshore-it-staffing":{
    heading:"How can Australian teams extend IT support through India?",
    choices:["Shared daytime support","Use a joint window for incidents that need Australian business context or customer approval.","Afternoon handover","Send open cases to India for further investigation when the local service desk finishes. Define who contacts the customer if the issue changes."],
    review:"How do you plan coverage across Australian time zones?",
    checks:["Name the service location instead of relying on one national time.","Check Sydney and Perth cutoffs separately if both are covered.","Confirm who takes priority incidents after the Australian shift."]
  },
  "/ca/offshore-it-staffing":{
    heading:"Should Canadian companies use one offshore shift or two?",
    choices:["Eastern Canada","A Toronto-based product team can reserve a shared review and hand the next implementation tasks to India in writing.","West Coast coverage","For Vancouver customers, price late coverage separately and decide which issues genuinely need a live response."],
    review:"What should a Canadian team ask an offshore supplier?",
    checks:["Confirm the billing currency and included shift hours.","Map each customer deadline to the correct Canadian city.","Assign a backup reviewer for handovers that miss the shared window."]
  },
  "/ae/offshore-it-staffing":{
    heading:"Which IT roles can a Dubai consultancy staff in India?",
    choices:["Client-facing consultant","Keep discovery, stakeholder workshops and business sign-off with someone who can meet the UAE client on its schedule.","Offshore implementation team","Use India-based specialists for configuration, integrations and regression testing once the process owner agrees on acceptance criteria."],
    review:"What should be ready before an offshore ERP rollout?",
    checks:["Identify which workshops require someone on site in the UAE.","Agree on the test environment and approved data for each module.","Confirm who demonstrates the configured process to the customer."]
  },
  "/sg/offshore-it-staffing":{
    heading:"How do Singapore teams staff a regional software rollout?",
    choices:["Shared engineering team","Use one India team to maintain common APIs, deployment tooling and regression tests across markets.","Market-specific support","Add a specialist for a particular integration, language or local workflow when it changes the release criteria."],
    review:"How should a Singapore lead review offshore delivery?",
    checks:["Separate common engineering tasks from market-specific exceptions.","Record a test owner and release date for each launch market.","Agree on a Singapore review time for unresolved cross-market dependencies."]
  },
  "/de/offshore-it-staffing":{
    heading:"How can German manufacturers use offshore SAP consultants?",
    choices:["Plant-facing work","Keep physical equipment checks and operator acceptance with the plant team. Specify where German-language workshops are required.","Remote SAP delivery","Assign interface testing, migration reconciliation and defect analysis to consultants in India using approved test records."],
    review:"What information does an offshore SAP team need?",
    checks:["List plants, modules and the interfaces involved in the change.","Confirm the language for defect reports and handover notes.","Book the plant reviewer before setting a cutover rehearsal date."]
  },
  "/nl/offshore-it-staffing":{
    heading:"How do Dutch software teams add offshore engineering capacity?",
    choices:["Embed an engineer","Choose an individual specialist when your Amsterdam lead can make frequent decisions about the same service.","Delegate an integration","Give a team in India an independent interface when the API contract and test environment are stable enough for parallel work."],
    review:"How should teams in the Netherlands and India split API work?",
    checks:["Agree on request formats, error responses and version support.","Give each team a test environment with matching fixtures.","Set a shared review for breaking changes before either team deploys."]
  }
};
