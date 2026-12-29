export type RoleDecision = {
  question: string;
  choices: [string, string, string, string];
  cost: string;
  offshore: string;
  owner: string;
  handover: string;
  test: string;
};

export const roleDecisions: Record<string, RoleDecision> = {
  "servicenow-developers": {
    question: "Do you need a ServiceNow developer or an administrator?",
    choices: ["Administrator", "Choose an administrator for catalogue maintenance, group assignments and routine changes to an established instance.", "Developer", "Choose a developer when a flow must call an external system, recover from an error or run across multiple applications."],
    cost: "Price a catalogue change separately from an ITOM rollout. Discovery across multiple networks can require a MID Server specialist and time from infrastructure owners.",
    offshore: "Give the India team a development instance, test identities and the expected approval path. Ask for an automated test with every change.",
    owner: "The platform owner approves elevated access, changes to shared tables and the production release window.",
    handover: "Before the US service desk opens, send a list of unassigned incidents with the rule that matched each one and the queue that should receive it.",
    test: "Ask to see the failed request, the retry and the final record in one trace."
  },
  "sap-consultants": {
    question: "SAP S/4HANA staffing: functional consultant or ABAP developer?",
    choices: ["Functional consultant", "Start with an FI, MM or SD consultant when a posting, pricing condition or purchasing rule needs to change.", "ABAP developer", "Bring in a developer when the team has agreed on the business rule and needs an extension, interface or custom report."],
    cost: "A single-module change and a multi-plant migration need different staffing budgets. Count plants, interfaces, mock cutovers and close cycles before comparing quotes.",
    offshore: "Send a masked set of purchase orders, receipts and invoices to the offshore team. Ask consultants to reconcile the migrated balances by company code.",
    owner: "Finance sets variance limits and the plant lead decides whether open orders can move into the new system.",
    handover: "Give the US plant controller an exception list by material and posting period, with the posting that caused each variance.",
    test: "Have the consultant trace one blocked invoice from purchase order to general ledger."
  },
  "salesforce-developers": {
    question: "Should you hire a Salesforce administrator or an Apex developer?",
    choices: ["Salesforce administrator", "An administrator can configure record pages, reports, permission sets and straightforward approval flows.", "Apex and LWC developer", "Look for engineering experience when a bulk update hits platform limits or a custom screen has to coordinate several systems."],
    cost: "Count the orgs, integrations and user groups affected by each change. Include time for testing under different permissions and realistic record volumes.",
    offshore: "Share the sandbox, field mappings and expected behaviour when the billing system rejects an update. Include bulk edits in acceptance testing.",
    owner: "Sales operations approves territory boundaries, record visibility and who receives credit for reassigned accounts.",
    handover: "Send the US sales manager a before-and-after view of ownership, open opportunities and any accounts without a representative.",
    test: "Ask what happens when 200 records enter the same flow together."
  },
  "data-engineers": {
    question: "Should you hire a data engineer or a data analyst?",
    choices: ["Data engineer", "Choose engineering when records arrive late, a schema changes without warning or a daily refresh depends on manual repairs.", "Data analyst", "Choose analysis when the underlying tables are reliable but teams need a metric definition, dashboard or explanation for a change."],
    cost: "Ask for separate estimates for historical backfills and daily processing. Data volume, refresh frequency and recovery requirements affect the staffing hours.",
    offshore: "Hand over source contracts, freshness targets and a staging dataset. The offshore team can build transformations and test how they recover after a missed run.",
    owner: "The data owner decides when a late feed should delay publication and which consumers need a warning.",
    handover: "Before the Eastern reporting deadline, publish the last successful load time, rows rejected and whether yesterday’s figures changed.",
    test: "Ask for a rerun that restores missing data without doubling the revenue total."
  },
  "data-scientists": {
    question: "Data scientist or machine learning engineer?",
    choices: ["Data scientist", "Hire a scientist to decide what to predict, design a fair experiment and measure whether a different decision improves the outcome.", "Machine learning engineer", "Hire an engineer to serve a model under load, monitor its behaviour and restore the previous version when performance drops."],
    cost: "Separate the cost of preparing labelled outcomes from the cost of modelling. A short feasibility study can establish whether a larger experiment is worth funding.",
    offshore: "Share historical decision dates, outcome windows and a baseline. Ask the India team to compare a simple rule with the proposed model on later data.",
    owner: "The business sponsor decides how much a missed opportunity costs and what improvement justifies changing the process.",
    handover: "Give the US retention lead renewal outcomes for contacted and comparison groups, including the cost of calls and discounts.",
    test: "Ask which inputs would actually have been available on the day of the prediction."
  },
  "machine-learning-engineers": {
    question: "ML engineering or MLOps for your next release?",
    choices: ["Machine learning engineer", "Choose a model engineer to tune ranking, reduce inference time or redesign the features used by a prediction service.", "MLOps engineer", "Choose an operations specialist when releases need reproducible training, model versioning and automated checks across environments."],
    cost: "Estimate model engineering hours separately from compute spend. Traffic peaks, retraining frequency and on-call cover change the operating budget.",
    offshore: "Give the offshore engineer a replayable workload and the latency budget. Test the model under peak demand and document the fallback response.",
    owner: "The product owner sets acceptable changes in ranking quality and the traffic share for a first release.",
    handover: "Share latency by traffic segment, changes in ranking and the fallback version with the US marketplace team before expanding exposure.",
    test: "Ask the engineer to show how one prediction maps back to a model and feature version."
  },
  "nlp-engineers": {
    question: "Do you need an NLP engineer or a language specialist?",
    choices: ["NLP engineer", "Choose an engineer to build classification, extraction or retrieval into a product and measure errors by language.", "Language specialist", "Bring in a fluent reviewer to define ambiguous labels, regional terminology and what a correct answer should mean."],
    cost: "Budget for reviewing each language and intent. A new language with few labelled tickets may need more annotation time than engineering time.",
    offshore: "Provide anonymised messages with language tags, abbreviations and disputed labels. Ask for a breakdown of errors by intent and language.",
    owner: "Support leads define which messages require immediate escalation and which misclassifications carry the highest cost.",
    handover: "Share bilingual routing errors with the US support lead and flag Spanish messages that switch into English mid-ticket.",
    test: "Ask how the classifier handles an unfamiliar product code and when it defers to a person."
  },
  "full-stack-developers": {
    question: "One full-stack developer or separate frontend and backend hires?",
    choices: ["Full-stack developer", "One engineer can own a contained feature when the design system, APIs and deployment process are already in place.", "Specialist pair", "Split ownership when the interface needs extensive accessibility work and the service also needs a major data migration."],
    cost: "Map the pages, API changes and database work in the first release. Compare the cost of parallel development with the time a single owner needs.",
    offshore: "Assign one user journey across the browser, API and database. Agree on the error states and include the deployment steps in the review.",
    owner: "The product manager sets user permissions, approves the journey and decides which unfinished steps block launch.",
    handover: "Provide the US portal owner a test login for each access level and a walkthrough of a failed request from browser to database.",
    test: "Ask how the UI recovers when a save succeeds on the server but the confirmation never arrives."
  },
  "backend-developers": {
    question: "Backend developer or database specialist?",
    choices: ["Backend developer", "Choose a backend engineer for API contracts, business logic, queues and the way services handle conflicting requests.", "Database specialist", "Choose database expertise for lock contention, replication delays or query plans that change sharply as data grows."],
    cost: "Include downstream dependencies, request volume and recovery testing in the quote. An endpoint that moves money needs more verification than a read-only lookup.",
    offshore: "Give the team an API contract and a replay of concurrent requests. Require repeatable tests for retries, ordering and expired messages.",
    owner: "The service owner defines the authoritative record and decides what customers see if the dependency is unavailable.",
    handover: "Give US retail operations a list of stock reservations that disagree with the warehouse count and the requests that produced them.",
    test: "Ask for a concurrency test in which two buyers try to reserve the final item."
  },
  "generative-ai-engineers": {
    question: "Hire a generative AI engineer or a data engineer first?",
    choices: ["Generative AI engineer", "Start here when approved documents are searchable and you need retrieval, prompt evaluation and controls for tool calls.", "Data engineer", "Start with data engineering when documents are duplicated, access rules are missing or current policies cannot be distinguished from retired versions."],
    cost: "Separate implementation hours from model usage. Estimate requests, context length, evaluation runs and the number of answers that require human review.",
    offshore: "Supply approved documents and a set of difficult questions. Test source citations, permission boundaries and how the assistant handles conflicting policies.",
    owner: "The product owner approves which sources the assistant can use and which actions require a person to sign off.",
    handover: "Send the US client lead a review pack linking each contested answer to its source version, access group and expected response.",
    test: "Ask the engineer to show a question the assistant should decline to answer."
  },
  "cloud-architects": {
    question: "Cloud architect or DevOps engineer?",
    choices: ["Cloud architect", "Hire an architect to choose account boundaries, network design and a recovery strategy before workloads move.", "DevOps engineer", "Hire a delivery engineer to turn an agreed design into infrastructure code, release pipelines and operating procedures."],
    cost: "Ask for discovery, migration and support estimates separately. Include the number of accounts, network connections and recovery exercises.",
    offshore: "Share the workload inventory and service dependencies. Ask the architect to compare failure scenarios and the cost of keeping a second environment ready.",
    owner: "Business owners set the maximum downtime and data loss they can accept for each service.",
    handover: "Give US operations the last recovery rehearsal, elapsed time and the dependencies that still rely on the original region.",
    test: "Ask which dependency would prevent a regional failover even if the application restarted successfully."
  },
  "devops-engineers": {
    question: "DevOps and cloud staffing: when do you need an SRE?",
    choices: ["DevOps engineer", "Choose DevOps for slow build pipelines, inconsistent environments and manual releases.", "Site reliability engineer", "Choose an SRE when incident load is growing and you need service objectives, better alerting and capacity planning."],
    cost: "Quote planned automation separately from overnight incident response. Set the number of services and release windows before pricing on-call cover.",
    offshore: "Assign pipeline improvements and rollback rehearsals to the India team. Give them a staging environment that reflects the production deployment path.",
    owner: "The service lead approves production access and decides when a release must pause because reliability has deteriorated.",
    handover: "Before the Pacific release window, share the deployed version, checks already run and the exact point at which the US lead should roll back.",
    test: "Ask for an incident where the engineer removed a recurring alert by fixing its cause."
  },
  "cybersecurity-engineers": {
    question: "Security engineer or SOC analyst?",
    choices: ["Security engineer", "Hire an engineer to implement identity controls, improve logging coverage and automate routine access reviews.", "SOC analyst", "Hire an analyst to investigate alerts, document findings and escalate cases to the right service owner."],
    cost: "Define the log sources, identity systems and shift coverage. Price implementation separately from ongoing monitoring and incident coordination.",
    offshore: "Provide approved event records and a documented escalation path. Have the offshore team group related alerts and identify gaps in the evidence.",
    owner: "The security lead sets severity thresholds, approves exceptions and authorises changes to user access.",
    handover: "Send the US response lead a prioritised queue with the affected service, timeline, outstanding evidence and action owner.",
    test: "Ask how the team confirms that a role change removed access to the previous department’s records."
  },
  "workday-consultants": {
    question: "Workday HCM functional consultant or integration consultant?",
    choices: ["HCM functional consultant", "Choose functional experience for staffing events, eligibility rules and approval chains inside Workday.", "Integration consultant", "Choose integration experience when worker changes must reach payroll, benefits or identity providers in a specific format."],
    cost: "Count business processes, countries, vendor feeds and parallel payroll runs. A benefits cycle may need extra testing time around the enrolment deadline.",
    offshore: "Supply masked worker histories and effective dates. Ask the team to replay transfers, corrections and future-dated changes through the downstream feed.",
    owner: "HR approves eligibility rules and payroll decides whether a late correction belongs in the current pay cycle.",
    handover: "Give US benefits administrators a location-by-location list of changes rejected by the provider and the effective dates at risk.",
    test: "Ask the consultant to distinguish a change entered today from a change effective next month."
  },
  "oracle-consultants": {
    question: "Oracle Fusion functional or technical consultant?",
    choices: ["Functional consultant", "Choose a finance or supply-chain consultant for approval rules, accounting treatment and reconciliation.", "Technical consultant", "Choose an integration or reporting specialist for Oracle Integration Cloud, data loads and scheduled extracts."],
    cost: "Identify the ledgers, interfaces and reporting periods in scope. Close support and historical reconciliation can require additional review cycles.",
    offshore: "Provide masked supplier records and expected postings. Ask the team to reconcile accepted, rejected and resubmitted invoices.",
    owner: "Finance approves posting dates, tolerance limits and any adjustment to a closed period.",
    handover: "Share a US close pack that separates unposted transactions from reporting delays and lists owners for unresolved balances.",
    test: "Ask how the consultant proves that a corrected import did not post the same invoice twice."
  },
  "frontend-developers": {
    question: "React developer or UI designer?",
    choices: ["Frontend developer", "Hire a developer to implement responsive components, form validation and accessible interactions against live APIs.", "UI designer", "Start with design when navigation, information hierarchy or interaction states are still undecided."],
    cost: "Count reusable components and interaction states alongside screens. Include the browsers, devices and accessibility checks required for acceptance.",
    offshore: "Share the design library, API responses and error states. Ask the engineer to test the same flow with a keyboard and a small touch screen.",
    owner: "The design lead approves component behaviour and the product owner signs off on wording and error recovery.",
    handover: "Give the US product owner a browser-by-browser record of the application form, including incomplete fields and recovery after a timeout.",
    test: "Ask the developer to complete a form using only the keyboard and explain where focus moves after an error."
  },
  "mobile-developers": {
    question: "Native iOS and Android developers or a cross-platform team?",
    choices: ["Swift and Kotlin", "Choose platform specialists when device integrations, background processing or performance constraints dominate the release.", "Flutter or React Native", "Consider a shared codebase when the two apps follow the same journeys and your team can test platform differences."],
    cost: "Include the supported device range, OS versions, store releases and any native modules. Allow time to test upgrades from the version customers already use.",
    offshore: "Provide device access and offline scenarios. Ask the team to record how local changes synchronise when connectivity returns.",
    owner: "Product and operations agree which updates can be merged and which conflicts require a person to choose.",
    handover: "Give the US field supervisor an inspection record created offline, its upload history and the final server copy.",
    test: "Ask what happens if a user closes the app halfway through uploading a photograph."
  },
  "qa-automation-engineers": {
    question: "QA automation engineer or manual tester?",
    choices: ["Automation engineer", "Prioritise automation for stable workflows that need frequent checks across releases, browsers or APIs.", "Exploratory tester", "Bring in a tester to investigate unfamiliar behaviour and changing requirements before deciding which checks to automate."],
    cost: "Separate the initial test framework from recurring maintenance. Include test data, browser coverage and time to investigate unreliable failures.",
    offshore: "Choose the journeys that must pass before deployment. Give the team repeatable test data and access to build logs.",
    owner: "The release lead decides which failures block deployment and which known issues can ship with an agreed fix date.",
    handover: "Deliver the US checkout team a failure report separating payment defects, unavailable dependencies and test environment issues.",
    test: "Ask for the steps used to distinguish an intermittent product defect from an unstable test."
  },
  "data-analysts": {
    question: "Data analyst or Power BI developer?",
    choices: ["Data analyst", "Choose an analyst when the work is to investigate changes, agree definitions and advise a commercial team.", "BI developer", "Choose a BI specialist when shared data models, report performance or access by region are the main constraints."],
    cost: "List the sources, measures and reporting audiences. Agree whether the scope includes cleaning source data or building only the reports.",
    offshore: "Provide a signed-off metric definition and a set of known transactions. Ask the analyst to explain exceptions before refreshing the dashboard.",
    owner: "Commercial and finance leads agree when returns and cancellations affect revenue and who can revise prior figures.",
    handover: "Give US regional managers comparable periods, the exchange-rate basis and a short explanation of the largest movements.",
    test: "Ask the analyst to reconcile a dashboard total to the underlying transactions after a customer return."
  },
  "java-developers": {
    question: "Java application developer or JVM performance specialist?",
    choices: ["Spring Boot developer", "Hire an application engineer for business rules, API changes and integration tests across Java services.", "JVM performance specialist", "Bring in a specialist when latency, memory use or thread contention changes under sustained load."],
    cost: "Include supported Java versions, library upgrades and load testing. Estimate the effort to maintain compatibility while older consumers migrate.",
    offshore: "Give engineers a reproducible build and a reference workload. Compare service responses and resource use before and after the upgrade.",
    owner: "The architecture lead decides which interfaces must remain compatible and when older versions can be retired.",
    handover: "Show the US insurance team which policy calculations still depend on the legacy service and which passed a side-by-side comparison.",
    test: "Ask which measurements would distinguish a slow database call from time spent waiting for an available thread."
  }
};
