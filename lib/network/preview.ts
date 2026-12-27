import { headers } from "next/headers";
import { directory, type Filters } from "./store";
import { roles } from "./roles";

export async function isNetworkPreview() {
  const host = (await headers()).get("host")?.split(":")[0];
  return host === "tempered-dodgerblue-narwhal-60.hostingersite.com" ||
    (process.env.NODE_ENV === "development" && process.env.NETWORK_DEMO === "1");
}

const names = [
  "Ananya R.","Rohan K.","Aditi N.","Karthik S.","Meera V.","Arjun M.","Sana P.","Vikram J.","Priya G.","Aditya B.",
  "Kavya D.","Nikhil A.","Isha T.","Aman L.","Tara S.","Varun N.","Nisha K.","Rahul R.","Sneha P.","Dev V.",
  "Manoj B.","Divya V.","Sanjay P.","Neha A.","Harish D.","Deepa S.","Gautam R.","Shalini K.","Anil N.","Ritika B.",
  "Suraj T.","Asha R.","Ravi M.","Maya P.","Siddharth S.","Radhika L.","Vivek D.","Parul N.","Ajay G.","Anjali J.",
  "Zoya M.","Arun C.","Riya K.","Akash D.","Shreya V.","Sameer S.","Diya N.","Pranav P.","Anika T.","Vishal B.",
  "Vedika G.","Kabir A.","Preeti L.","Anand N.","Avantika R.","Harsh K.","Reema J.","Tejas V.","Naina M.","Sahil P.",
  "Raj H.", "Ira I.", "Nitin J.", "Anu K.", "Ved L.", "Anya M.", "Neil N.", "Ritu O.", "Yash P.", "Jaya Q.", "Pooja R.", "Rahul S.", "Tanvi T.", "Shyam U.", "Mala V.", "Kiran W.", "Aparna X.", "Jai A.", "Uma B.", "Ajit C.", "Nila D.", "Lalit E.", "Seema F.", "Kartik G.", "Lata H.", "Rohit I.", "Aarti J.", "Naveen K.", "Shruti L.", "Milan M.", "Vikas N.", "Leela O.", "Ajay P.", "Simran Q.", "Ishan R.", "Rekha S.", "Anand T.", "Priti U.", "Vivek V.", "Smita W.", "Radha X.", "Deepak A.", "Garima B.", "Ravi C.", "Payal D.", "Mahesh E.", "Kriti F.", "Hari G.", "Suja H.", "Amit I.", "Sid J.", "Saloni K.", "Pradeep L.", "Neetu M.", "Rishi N.", "Swati O.", "Jay P.", "Kaira Q.", "Vinay R.", "Neha S."
];
const cities = ["Bengaluru","Pune","Chennai","Hyderabad","Mumbai","Coimbatore","Noida","Gurugram"];
const start = ["Within 30 days","Immediate","31–60 days","Over 60 days","Ask FyerX"];
const projects: Record<string,string[]> = {
  "servicenow-developers":["Built employee onboarding flows across HR and IT with automated access requests.","Reconciled duplicate devices in a CMDB after two discovery sources merged.","Connected the service catalogue to identity provisioning with retry controls.",
    "Automated laptop returns.", "Reconciled duplicate server records.", "Built a field support portal."],
  "sap-consultants":["Led FI reconciliation during an ECC to S/4HANA cutover for a manufacturing group.","Mapped invoice exceptions across purchasing and accounts payable.","Adapted ABAP reports and tested custom code against the new ledger.",
    "Rehearsed inventory cutover.", "Mapped credit approvals.", "Migrated supplier master records."],
  "salesforce-developers":["Built a Lightning workspace for service agents handling subscription renewals.","Designed an Apex integration to synchronise invoices and opportunities.","Consolidated lead routing rules for regional sales teams in Sales Cloud.",
    "Routed warranty claims.", "Automated quote renewals.", "Synced partner orders."],
  "data-engineers":["Built Spark pipelines to reconcile store sales with online orders before daily reporting.","Migrated billing workloads to Snowflake with incremental dbt models.","Designed Airflow backfills for late events without duplicating transactions.",
    "Replayed delayed order events.", "Migrated warehouse tables.", "Built quality checks for clickstreams."],
  "data-scientists":["Modelled customer churn and tested retention offers against a holdout group.","Built demand forecasts for seasonal products across regional warehouses.","Designed experiments to measure the impact of new product recommendations.",
    "Forecast seasonal demand.", "Measured the impact of discounts.", "Estimated default risk."],
  "machine-learning-engineers":["Deployed a low-latency product ranking model with a fallback for peak traffic.","Built model monitoring for fraud scores across payment channels.","Automated training and evaluation for a multilingual classifier.",
    "Deployed a defect classifier.", "Monitored drift in fraud scores.", "Compressed a mobile image model."],
  "nlp-engineers":["Built a multilingual knowledge search tool with document-level permissions.","Trained a model to extract line items from supplier invoices.","Created a benchmark for support answers in English, Tamil and Hindi.",
    "Tagged multilingual support tickets.", "Extracted entities from invoices.", "Tuned catalogue search."],
  "full-stack-developers":["Built a React checkout and a Node.js API that recovers interrupted payments.","Delivered a scheduling dashboard with live appointment updates.","Shipped a customer portal with organisation-level access controls.",
    "Built a booking calendar.", "Shipped a returns dashboard.", "Integrated merchant sign-up."],
  "backend-developers":["Designed idempotent payment APIs for mobile checkout retries.","Rebuilt a stock reservation service with PostgreSQL and Kafka.","Introduced distributed tracing to investigate slow fulfilment requests.",
    "Designed a payment retry queue.", "Handled concurrent ticket reservations.", "Isolated tenant billing records."],
  "generative-ai-engineers":["Built a retrieval assistant that cites passages from internal policy manuals.","Added human approval to an AI workflow that updates service tickets.","Evaluated model quality and cost across multilingual contact centre transcripts.",
    "Evaluated citation accuracy.", "Built a product support assistant.", "Routed document queries by department."],
  "cloud-architects":["Designed an AWS landing zone for a multi-account finance platform.","Rehearsed an Azure migration with database recovery checkpoints.","Mapped team ownership and spending limits across shared cloud services.",
    "Planned recovery across regions.", "Designed network boundaries.", "Migrated a retail storefront."],
  "devops-engineers":["Introduced progressive releases and automatic rollback for Kubernetes services.","Built reusable Terraform modules for isolated test environments.","Reworked on-call alerts around customer-visible service failures.",
    "Implemented canary deployments.", "Automated cluster upgrades.", "Standardised service telemetry."],
  "cybersecurity-engineers":["Built detection rules for unusual sign-ins and reviewed exceptions with support.","Automated quarterly reviews of cloud access permissions.","Investigated endpoint alerts and documented an incident response playbook.",
    "Centralised identity alerts.", "Reviewed cloud permissions.", "Built incident triage workflows."],
  "workday-consultants":["Configured approval paths for international transfers and payroll changes.","Built a Workday Studio feed for employee benefits.","Created headcount reports with role-based access for regional HR leads.",
    "Connected payroll feeds.", "Configured leave policies.", "Migrated employee benefits."],
  "oracle-consultants":["Connected supplier invoice feeds to Oracle Fusion Financials.","Designed OTBI dashboards for month-end close.","Built reconciliation checks for ledger data moving through OIC.",
    "Reconciled ledger exports.", "Automated purchase approvals.", "Created expense reports."],
  "frontend-developers":["Redesigned a trading dashboard for keyboard and small-screen navigation.","Built a shared React component library for several customer portals.","Improved product search rendering on low-bandwidth devices.",
    "Built accessible checkout forms.", "Reduced dashboard load times.", "Created shared design tokens."],
  "mobile-developers":["Built offline visit capture and conflict resolution for field agents.","Shipped a Flutter payments flow across Android and iOS.","Integrated Bluetooth devices with a native Android inventory app.",
    "Added offline synchronisation.", "Built biometric sign-in.", "Shipped push notification preferences."],
  "qa-automation-engineers":["Created Playwright tests for refunds and payment retries.","Introduced API contract checks into the release pipeline.","Built a cross-device regression suite for a mobile booking app.",
    "Tested payment webhooks.", "Automated mobile regression.", "Simulated peak booking traffic."],
  "data-analysts":["Reconciled renewal metrics across CRM and finance data in Power BI.","Built SQL cohorts to measure repeat purchasing by region.","Created Tableau dashboards for warehouse capacity planning.",
    "Mapped subscription churn.", "Rebuilt a sales funnel dashboard.", "Analysed returns by product line."],
  "java-developers":["Migrated a Spring Boot order service to a newer JDK with staged releases.","Tuned connection pooling for a high-volume booking system.","Developed a Kafka consumer for delayed settlement events.",
    "Tuned JVM memory usage.", "Migrated legacy authentication.", "Built asynchronous settlement jobs."]
};

export async function listings(filters: Filters, size = 12) {
  const demo = await isNetworkPreview();
  if (!demo) {
    const published = directory(filters, false, size);
    // Keep searches within the real directory once this specialty has live profiles.
    if (published.total || directory({role: filters.role}, false, 1).total) {
      return {...published, demo, sample: false};
    }
  }
  const samples = names.map((name,i)=>{
    const role = roles[i % roles.length];
    const variant = Math.floor(i/roles.length);
    const skills = [...role.skills.slice(variant),...role.skills.slice(0,variant)];
    return {
      id:"demo-"+i, name, role:role.slug, city:cities[(i+variant)%cities.length],
      years:4+(i*7+variant)%10, availability:start[(i+variant)%start.length],
      skills:[...new Set([...skills.slice(0,4),...role.technologies.slice(variant*2,variant*2+2)])].join(", "), project:projects[role.slug][variant], hasPhoto:0
    };
  });
  const terms = filters.q?.toLowerCase().trim().split(/[,\s]+/) || [];
  const matches = samples.filter(p=>{
    const text = [p.role.replaceAll("-"," "),p.skills,p.project,roles.find(r=>r.slug===p.role)?.specialty].join(" ").toLowerCase();
    return (!filters.role || p.role===filters.role) && (!filters.availability || p.availability===filters.availability)
      && p.years >= (Number(filters.years)||0) && p.city.toLowerCase().includes(filters.city?.trim().toLowerCase()||"")
      && terms.every(term=>text.includes(term));
  });
  const page = Math.max(1,Math.min(Math.ceil(matches.length/size),Math.floor(Number(filters.page))||1));
  return {profiles:matches.slice((page-1)*size,page*size),total:matches.length,page,demo,sample:true};
}
