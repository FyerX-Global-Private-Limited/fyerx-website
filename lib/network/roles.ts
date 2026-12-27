export const roles = [
  {
    slug: "servicenow-developers", title: "ServiceNow developers", specialty: "ServiceNow",
    technologies: ["Discovery","Service Mapping","HRSD","CSM","GlideRecord","ATF","UI Builder","Service Portal","MID Server","ACLs","ITAM","JavaScript"],
    skills: ["ITSM", "ITOM", "CMDB", "Flow Designer", "IntegrationHub", "ServiceNow"],
    brief: "A service catalogue rollout and a CMDB clean-up call for different ServiceNow experience. Tell us which modules are live and what needs to change before the next upgrade.",
    project: "Launching employee onboarding across HR and IT",
    delivery: "Look for someone who has mapped approvals, connected an identity provider and handled partial failures when one system is unavailable.",
    question: "How would you stop a retried flow from creating a second account?",
    evidence: "Listen for a stable employee identifier, a lookup before creation and a way for support teams to replay a failed step. Ask which parts the developer personally configured.",
    choice: "For discovery and service mapping, prioritise ITOM and hands-on work with identification rules. For a request portal, ask for catalogue items, client scripts and access controls."
  },
  {
    slug: "sap-consultants", title: "SAP consultants", specialty: "SAP",
    technologies: ["ABAP","SAP BTP","Fiori","SAP SD","SAP MM","SAP PP","SAP EWM","SAP GRC","SAP Basis","SuccessFactors","SAP CPI","SAP BW"],
    skills: ["S/4HANA", "ABAP", "SAP FI", "SAP CO", "SAP MM", "SAP SD", "Fiori"],
    brief: "Start with the business process that needs to work on day one. FyerX can narrow a search by SAP module, implementation phase and the decisions your consultant will own.",
    project: "Moving procure-to-pay from ECC to S/4HANA",
    delivery: "A functional consultant should be able to trace a purchase order through receipt, invoice matching and the finance posting, including the exceptions users see at month-end.",
    question: "How did you reconcile open transactions during cutover?",
    evidence: "Ask for one mismatch, the reports used to isolate it, who signed off the correction and how the team decided it was safe to open the system.",
    choice: "Choose a functional lead for configuration and user acceptance. Add ABAP expertise for custom code remediation and integration experience for external procurement systems."
  },
  {
    slug: "salesforce-developers", title: "Salesforce developers", specialty: "Salesforce",
    technologies: ["Sales Cloud","Service Cloud","Experience Cloud","CPQ","SOQL","Salesforce Flow","Marketing Cloud","MuleSoft","Data Cloud","Visualforce","OmniStudio","Salesforce DX"],
    skills: ["Apex", "LWC", "Sales Cloud", "Service Cloud", "SOQL", "Salesforce Flow"],
    brief: "Share the Salesforce cloud you use, your release process and the automation that is becoming hard to maintain. Those details help us match developers to your org.",
    project: "Keeping CRM and billing records in sync",
    delivery: "Look for ownership of record matching, bulk updates, error handling and access rules across the sales and finance teams.",
    question: "What happens if a nightly import updates thousands of opportunities?",
    evidence: "Ask the developer to trace the automation order, explain how they avoid queries inside loops and show how they test a failed batch.",
    choice: "A Flow specialist can simplify routing. Bring in Apex experience for complex transactions and Lightning Web Components experience for custom workspaces."
  },
  {
    slug: "data-engineers", title: "data engineers", specialty: "Data engineering",
    technologies: ["Snowflake","Databricks","Redshift","BigQuery","Azure Data Factory","Flink","Delta Lake","AWS Glue","PySpark","Scala","Dagster","Dataflow"],
    skills: ["SQL", "Python", "Spark", "Airflow", "Databricks", "Snowflake", "dbt"],
    brief: "Tell us how much data moves, how quickly it must arrive and who depends on it. We use those constraints to distinguish warehouse modelling from streaming and platform work.",
    project: "Getting dependable sales figures before the US workday",
    delivery: "Look for someone who can set freshness checks, trace late events and rerun a partition without doubling yesterday’s orders.",
    question: "How would you recover a week of missing events while daily loads keep running?",
    evidence: "Ask how they isolate the backfill, deal with duplicates, compare totals with source records and tell dashboard users when the figures are reliable.",
    choice: "A warehouse team may need SQL and dbt depth. For high-volume ingestion, ask about partition design, throughput and incident response."
  },
  {
    slug: "data-scientists", title: "data scientists", specialty: "Data science",
    technologies: ["Pandas","NumPy","XGBoost","TensorFlow","SciPy","Time series","Causal inference","Forecasting","R","Bayesian modelling","Statsmodels","Feature engineering"],
    skills: ["Python", "SQL", "Pandas", "scikit-learn", "Forecasting", "A/B testing"],
    brief: "Which decision will change if a prediction improves? We start the search with the decision, the data available at that moment and the cost of a wrong answer.",
    project: "Predicting which customers are likely to leave",
    delivery: "The scientist needs to choose a prediction window, rule out information collected after cancellation and design a test with the retention team.",
    question: "How would you decide which 500 accounts to contact each week?",
    evidence: "Look for a comparison with today’s selection rule and a holdout group to measure incremental retention. Ask how contact costs affect the threshold.",
    choice: "Prioritise experimentation for product decisions, time series experience for demand planning and modelling plus deployment support for recurring scores."
  },
  {
    slug: "machine-learning-engineers", title: "machine learning engineers", specialty: "AI & ML",
    technologies: ["Keras","TensorFlow","ONNX","Kubeflow","SageMaker","Vertex AI","Ray","FastAPI","Model monitoring","Feature stores","Triton","Computer vision"],
    skills: ["PyTorch", "TensorFlow", "Python", "MLflow", "MLOps", "Kubernetes"],
    brief: "Share your model, serving environment and latency target. A team moving a prototype into production needs different experience from one reducing GPU spend.",
    project: "Rolling out a recommendation model during peak traffic",
    delivery: "Look for hands-on work with versioned features, traffic splitting, monitoring and a fallback when predictions time out.",
    question: "Offline accuracy improved but conversions fell. What would you check first?",
    evidence: "A useful answer separates data drift from serving delays and feature mismatches. Ask what the engineer would measure before rolling back.",
    choice: "For an existing model, prioritise deployment and observability. For a new architecture, ask for training experiments and the trade-offs behind model selection."
  },
  {
    slug: "nlp-engineers", title: "NLP engineers", specialty: "Language AI",
    technologies: ["spaCy","NLTK","Tokenisation","BERT","Named entity recognition","Sentiment analysis","Translation","Speech recognition","Reranking","Text classification","FAISS","Elasticsearch"],
    skills: ["RAG", "Transformers", "NLP", "Python", "Embeddings", "LLM"],
    brief: "Bring examples of the language your product has to understand. We can scope a search around document extraction, semantic search or multilingual support.",
    project: "Answering support questions from a changing knowledge base",
    delivery: "Ask how the engineer handles outdated documents, permissions and questions for which the knowledge base has no answer.",
    question: "How would you tell whether search or generation caused a wrong answer?",
    evidence: "Look for labelled queries, separate retrieval and answer checks, source citations and a test for restricted documents.",
    choice: "For structured fields in scanned documents, prioritise OCR and extraction evaluation. For assistants, ask for retrieval quality, grounding and inference cost."
  },
  {
    slug: "full-stack-developers", title: "full-stack developers", specialty: "Full stack",
    technologies: ["Vue.js","Angular","Svelte","Express.js","Django","Laravel","Ruby on Rails","GraphQL","Spring Boot","MongoDB","ASP.NET Core","Redis"],
    skills: ["React", "Node.js", "TypeScript", "Java", "Next.js", "PostgreSQL"],
    brief: "Describe the feature your next developer will ship and the split between interface and backend work. FyerX can target the part of the stack where your team needs the most ownership.",
    project: "Shipping checkout across a web app and payment API",
    delivery: "Look for a developer who has handled slow mobile connections, payment retries, database transactions and release monitoring.",
    question: "What should a customer see when payment succeeds but the browser loses the response?",
    evidence: "Ask how the client recovers order state, how the API prevents a duplicate charge and which automated tests cover the failure.",
    choice: "Choose frontend depth for interaction-heavy workflows. Prioritise backend experience where transactions, integrations or high concurrency carry most of the risk."
  },
  {
    slug: "backend-developers", title: "backend developers", specialty: "Backend",
    technologies: ["Go","Django","Spring Boot","Express.js","NestJS","FastAPI","Ruby on Rails","ASP.NET Core","GraphQL","MySQL","MongoDB","RabbitMQ"],
    skills: ["Node.js","Go","Java","PostgreSQL","Redis","Kafka"],
    brief: "Share the busiest request your API handles and what happens when it fails. We’ll focus the search on the services, storage and operational work your next engineer will own.",
    project: "Keeping orders consistent through retries",
    delivery: "Trace one checkout request from the mobile app to the inventory service and payment provider. Find out who designed the boundaries and handled production incidents.",
    question: "Two workers receive the same order. What keeps stock accurate?",
    evidence: "A unique request key helps, but ask how inventory updates and event delivery stay consistent after a crash. Have them walk through a replay.",
    choice: "For a new API, test contract design and schema evolution. For an existing platform under pressure, prioritise profiling, query plans and incident recovery."
  },
  {
    slug: "generative-ai-engineers", title: "generative AI engineers", specialty: "Generative AI",
    technologies: ["LangChain","LangGraph","LlamaIndex","Azure OpenAI","Amazon Bedrock","Pinecone","Qdrant","LoRA","Tool calling","Prompt evaluation","Agent workflows","pgvector"],
    skills: ["LLM","RAG","LangChain","Python","Vector search","AI agents"],
    brief: "Bring one task that people repeat every day and a few examples of where your prototype gets it wrong. We’ll look for engineers who can measure the risks before launch.",
    project: "Routing service tickets with an AI assistant",
    delivery: "Look for experience combining retrieval, tool calls and explicit permission checks. Ask who decides when a ticket goes back to a person.",
    question: "What would keep the assistant from closing the wrong ticket?",
    evidence: "Listen for scoped actions, confirmation before sensitive changes and a test suite covering ambiguous or malicious inputs.",
    choice: "For an internal knowledge tool, weight retrieval and access control. For a customer workflow, include latency, escalation and traceability."
  },
  {
    slug: "cloud-architects", title: "cloud architects", specialty: "Cloud architecture",
    technologies: ["Google Cloud","CloudFormation","Azure Bicep","Landing zones","FinOps","Cloud networking","Disaster recovery","AWS Lambda","Azure Functions","Cloud Run","VPC","Cloud migration"],
    skills: ["AWS","Azure","GCP","Terraform","IAM","FinOps"],
    brief: "Tell us what you run today, what needs to move and how long each service can be unavailable. Those constraints shape the cloud architecture brief.",
    project: "Moving a billing service without missing a payment",
    delivery: "Ask for the dependency map, network boundaries and rehearsal plan. A useful example includes how the team measured replication lag.",
    question: "What would make you call off the cutover?",
    evidence: "Look for explicit thresholds, a decision owner and a way to reconcile writes made after the switch.",
    choice: "Choose migration experience for a data centre exit. For a growing cloud estate, focus on governance, cost attribution and identity design."
  },
  {
    slug: "devops-engineers", title: "DevOps engineers", specialty: "DevOps & SRE",
    technologies: ["Helm","Argo CD","Jenkins","GitLab CI","GitHub Actions","Ansible","Prometheus","Grafana","OpenTelemetry","Linux","Istio","Site reliability"],
    skills: ["Kubernetes","Docker","Terraform","GitHub Actions","Prometheus","SRE"],
    brief: "A slow deployment pipeline and a fragile on-call rotation need different fixes. Share your release cadence, incident history and stack with FyerX.",
    project: "Releasing a service without taking the whole cluster offline",
    delivery: "Ask about readiness checks, workload limits and the signals used to pause a rollout before it affects every customer.",
    question: "What if a deployment looks healthy but checkout errors climb?",
    evidence: "Look for customer-facing metrics, a comparison between old and new versions and a tested rollback for database changes.",
    choice: "Choose CI and infrastructure experience to shorten build times. For reliability work, look for service objectives and ownership of incident follow-up."
  },
  {
    slug: "cybersecurity-engineers", title: "cybersecurity engineers", specialty: "Cybersecurity",
    technologies: ["Microsoft Sentinel","Splunk","Cloud security","Application security","EDR","Threat modelling","Okta","Entra ID","Zero trust","SOC operations","Security automation","Incident response"],
    skills: ["IAM","SIEM","Azure Sentinel","EDR","Zero Trust","Cloud security"],
    brief: "Tell us which assets need protection and who responds to alerts. We can focus on cloud identity, detection engineering or operational response.",
    project: "Reducing noise in an identity monitoring queue",
    delivery: "Ask how detections were tested with the security operations team and how exceptions for service accounts were documented.",
    question: "How do you know a quieter alert queue is still effective?",
    evidence: "Listen for labelled examples, coverage checks, missed incident reviews and clear ownership of rule changes.",
    choice: "Choose IAM depth for least-privilege work. Choose SIEM and detection experience for monitoring, investigation and response."
  },
  {
    slug: "workday-consultants", title: "Workday consultants", specialty: "Workday",
    technologies: ["Adaptive Planning","Prism Analytics","Workday Studio","Payroll","Benefits","Compensation","Absence","Time Tracking","EIB","Core Connectors","Recruiting","Financial Management"],
    skills: ["HCM","Workday Studio","EIB","Payroll","Reporting","Integrations"],
    brief: "Start with the employee event that needs to work reliably. Hiring, transfers and payroll exports each require a different mix of functional and integration expertise.",
    project: "Getting internal transfers into payroll on time",
    delivery: "Ask for an example involving effective dates, retroactive changes and security groups across two business units.",
    question: "How would you handle a transfer corrected after payroll closed?",
    evidence: "Look for an audit trail, a reconciliation report and agreement with payroll on the next adjustment cycle.",
    choice: "For HR process redesign, prioritise tenant configuration. For downstream systems, test Studio, EIB and error recovery."
  },
  {
    slug: "oracle-consultants", title: "Oracle consultants", specialty: "Oracle Fusion",
    technologies: ["Oracle HCM","Oracle SCM","Oracle EPM","OCI","PL/SQL","Oracle APEX","BI Publisher","Procurement","Receivables","Payables","General Ledger","Oracle EBS"],
    skills: ["Oracle Fusion","ERP","PL/SQL","OIC","OTBI","Financials"],
    brief: "Identify the Fusion modules, reporting deadlines and external systems in scope. We’ll use those details to distinguish finance configuration from integration delivery.",
    project: "Connecting supplier invoices to Fusion Financials",
    delivery: "Ask how supplier records, tax codes and invoice exceptions are validated before posting to the ledger.",
    question: "How would you handle an import that partially succeeded?",
    evidence: "A strong answer covers control totals, duplicate prevention and a targeted resubmission of rejected rows.",
    choice: "For a new ledger, look for functional finance ownership. For connected systems, ask for OIC monitoring and reconciliation experience."
  },
  {
    slug: "frontend-developers", title: "frontend developers", specialty: "Frontend",
    technologies: ["Vue.js","Angular","Next.js","Svelte","Redux","Storybook","Web Components","WCAG","Tailwind CSS","Vite","Jest","Design systems"],
    skills: ["React","TypeScript","Next.js","Angular","CSS","Accessibility"],
    brief: "Show us the screens your customers use most and the devices they rely on. We can target developers who have owned similar interactions and performance constraints.",
    project: "Making a dense dashboard usable on a phone",
    delivery: "Look for practical decisions around information hierarchy, touch targets, keyboard navigation and slow network states.",
    question: "How do you keep filters useful while results are loading?",
    evidence: "Ask about cancelling stale requests, preserving input focus and announcing changes to screen readers.",
    choice: "For a product refresh, prioritise component systems. For a slow storefront, ask for browser profiling and real-device performance work."
  },
  {
    slug: "mobile-developers", title: "mobile developers", specialty: "Mobile",
    technologies: ["SwiftUI","Jetpack Compose","Dart","Firebase","Room","Core Data","GraphQL","Kotlin Multiplatform","Android SDK","Xcode","Bluetooth LE","Mobile payments"],
    skills: ["Swift","Kotlin","Flutter","React Native","Android","iOS"],
    brief: "Share your supported devices, app release schedule and native integrations. We’ll narrow the search around the parts of your product that depend on the operating system.",
    project: "Capturing field visits without a reliable signal",
    delivery: "Look for local persistence, careful battery use and synchronisation that survives a restart midway through an upload.",
    question: "What if two devices edit the same record offline?",
    evidence: "Ask how the app identifies conflicts, protects unsent work and tells users which changes still need attention.",
    choice: "Prioritise native experience for Bluetooth, background services or camera workloads. Cross-platform depth matters for shared product flows."
  },
  {
    slug: "qa-automation-engineers", title: "QA automation engineers", specialty: "QA automation",
    technologies: ["Cypress","Appium","JMeter","Postman","REST Assured","Cucumber","TestNG","JUnit","BrowserStack","k6","API testing","Performance testing"],
    skills: ["Playwright","Selenium","API testing","Appium","CI/CD","TypeScript"],
    brief: "Tell us which releases cause the most uncertainty. We’ll look for engineers who can cover the risky paths and make failures easy to diagnose.",
    project: "Making checkout tests reliable before a release",
    delivery: "Ask for examples of test data isolation, stable selectors and API fixtures that keep the browser suite focused.",
    question: "A test fails only in CI. How would you investigate it?",
    evidence: "Listen for trace capture, replay under the same conditions and a way to separate product failures from timing issues.",
    choice: "For web releases, prioritise browser and API automation. For native apps, include device coverage and store-release checks."
  },
  {
    slug: "data-analysts", title: "data analysts", specialty: "Analytics & BI",
    technologies: ["Looker","DAX","Excel","Power Query","Google Analytics","Metabase","Qlik Sense","Snowflake","BigQuery","Cohort analysis","Data visualisation","Product analytics"],
    skills: ["SQL","Power BI","Tableau","DAX","Excel","Looker"],
    brief: "Which number does your team debate every Monday? We’ll look for analysts who can agree definitions with the business and trace discrepancies back to source data.",
    project: "Giving sales and finance one renewal report",
    delivery: "Look for fluency with joins, date ranges, changing account owners and the difference between a booking and recognised revenue.",
    question: "Why do two reports show different renewal rates?",
    evidence: "Ask for a reconciliation at account level and a clear explanation of the cohort, exclusions and reporting date.",
    choice: "For a metrics layer, weight SQL and modelling. For an executive dashboard, test visual clarity and communication with business owners."
  },
  {
    slug: "java-developers", title: "Java developers", specialty: "Java & Spring",
    technologies: ["Hibernate","JPA","Quarkus","Micronaut","Spring Security","JVM tuning","Maven","Gradle","JUnit","WebFlux","Jakarta EE","Multithreading"],
    skills: ["Java","Spring Boot","Hibernate","JVM","Kafka","Microservices"],
    brief: "Share the JDK version, service boundaries and performance issues your team is handling. We can target modernisation, backend delivery or production tuning.",
    project: "Upgrading a high-traffic Spring application",
    delivery: "Ask how the team identified incompatible libraries, tested integrations and compared latency before and after the upgrade.",
    question: "Where would you look if response times doubled after migration?",
    evidence: "Expect a baseline, request traces and evidence from thread pools, database calls and garbage collection before tuning.",
    choice: "For a framework upgrade, look for compatibility testing. For throughput problems, prioritise JVM profiling and concurrency experience."
  }
];

export type HiringRole = typeof roles[number];
export function findRole(slug: string) {
  return roles.find(role => role.slug === slug);
}
