export const roles = [
  {
    slug: "servicenow-developers", title: "ServiceNow developers", specialty: "ServiceNow",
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
    skills: ["React", "Node.js", "TypeScript", "Java", "Next.js", "PostgreSQL"],
    brief: "Describe the feature your next developer will ship and the split between interface and backend work. FyerX can target the part of the stack where your team needs the most ownership.",
    project: "Shipping checkout across a web app and payment API",
    delivery: "Look for a developer who has handled slow mobile connections, payment retries, database transactions and release monitoring.",
    question: "What should a customer see when payment succeeds but the browser loses the response?",
    evidence: "Ask how the client recovers order state, how the API prevents a duplicate charge and which automated tests cover the failure.",
    choice: "Choose frontend depth for interaction-heavy workflows. Prioritise backend experience where transactions, integrations or high concurrency carry most of the risk."
  }
];

export type HiringRole = typeof roles[number];
export function findRole(slug: string) {
  return roles.find(role => role.slug === slug);
}