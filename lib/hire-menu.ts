import type { MobileMenuCategory } from "@/components/layout/shared/MobileMegaMenuSection";

function guide(label: string, slug: string, image: string) {
  return { label, href: "/hire/" + slug, image: "/Technology-Menu/" + image + ".webp", icon: "gear" as const };
}

function model(label: string, slug: string, image: string) {
  return { label, href: "/offshore-staffing/" + slug, image: "/Talent-menu/" + image + ".webp", icon: "personPlus" as const };
}

const roleCategories: MobileMenuCategory[] = [
  {
    label: "Enterprise platforms",
    subtitle: "ServiceNow, SAP & CRM",
    avatar: "/avatar/1.webp",
    image: "/Technology-Menu/Enterprise-Platforms.webp",
    items: [
      guide("ServiceNow developers", "servicenow-developers", "Service-and-Workflow-Platforms"),
      guide("SAP consultants", "sap-consultants", "ERP-and-Business-Platforms"),
      guide("Salesforce developers", "salesforce-developers", "CRM-and-Productivity-Platforms"),
      guide("Oracle consultants", "oracle-consultants", "Data-Foundations"),
      guide("Workday consultants", "workday-consultants", "Process-Automation"),
    ],
  },
  {
    label: "Software engineering",
    subtitle: "Web, mobile & testing",
    avatar: "/avatar/2.webp",
    image: "/Technology-Menu/Digital-Transformation.webp",
    items: [
      guide("Full-stack developers", "full-stack-developers", "Application-Modernisation"),
      guide("Backend developers", "backend-developers", "Platform-Engineering"),
      guide("Frontend developers", "frontend-developers", "Connected-Experiences"),
      guide("Mobile developers", "mobile-developers", "Delivery-Foundations"),
      guide("Java developers", "java-developers", "Automation-and-Integration"),
      guide("QA automation engineers", "qa-automation-engineers", "Process-Automation"),
    ],
  },
  {
    label: "Data & AI",
    subtitle: "Analytics, ML & generative AI",
    avatar: "/avatar/3.webp",
    image: "/Technology-Menu/Data-and-AI.webp",
    items: [
      guide("Data scientists", "data-scientists", "Analytics-and-Reporting"),
      guide("Data engineers", "data-engineers", "Data-Foundations"),
      guide("Machine learning engineers", "machine-learning-engineers", "ML-Operations"),
      guide("Generative AI engineers", "generative-ai-engineers", "AI-Enablement"),
      guide("NLP engineers", "nlp-engineers", "Connected-Experiences"),
      guide("Data analysts", "data-analysts", "Strategy-and-Roadmap"),
    ],
  },
  {
    label: "Cloud & security",
    subtitle: "Infrastructure & DevOps",
    avatar: "/avatar/4.webp",
    image: "/Technology-Menu/Cloud-and-DevOps.webp",
    items: [
      guide("Cloud architects", "cloud-architects", "Cloud-Transformation"),
      guide("DevOps engineers", "devops-engineers", "DevOps-and-Delivery"),
      guide("Cybersecurity engineers", "cybersecurity-engineers", "Reliability-and-Cost"),
    ],
  },
];

const hireCategories: MobileMenuCategory[] = [
  ...roleCategories,
  {
    label: "Hiring models",
    subtitle: "FTE, C2H & C2C",
    avatar: "/avatar/5.webp",
    image: "/Talent-menu/Permanent-Hiring-and-Executive-Search.webp",
    items: [
      model("Permanent hiring (FTE)", "permanent-recruitment", "Permanent-Hiring"),
      model("Contract to hire (C2H)", "contract-to-hire", "Project-Based-Staffing"),
      model("Contract staffing (C2C)", "contract-staffing", "IT-and-Tech-Contract-Roles"),
      model("Dedicated teams", "dedicated-development-teams", "Remote-Team-Building"),
      model("IT staff augmentation", "it-staff-augmentation", "Bulk-Staffing"),
      model("Recruitment outsourcing", "recruitment-process-outsourcing", "Enterprise-RPO"),
      model("Cost calculator", "cost-calculator", "Compensation-Benchmarking"),
      model("Team builder", "team-builder", "Hiring-Assessments"),
    ],
  },
  {
    label: "Offshore hiring",
    subtitle: "Hire in India by market",
    avatar: "/avatar/6.webp",
    image: "/Talent-menu/Global-Staffing.webp",
    items: [
      ["United States", "us"], ["United Kingdom", "uk"],
      ["Australia", "au"], ["Canada", "ca"],
      ["United Arab Emirates", "ae"], ["Singapore", "sg"],
      ["Germany", "de"], ["Netherlands", "nl"],
    ].map(([label, country]) => ({ label, href: "/" + country + "/offshore-it-staffing", icon: "globe" as const })),
  },
];

const hireMenu = {
  categories: hireCategories,
  hoverColor: "#730031",
  activeItemBg: "#fce8ef",
  visitHomeHref: "/offshore-staffing",
  visitHomeLabel: "Explore hiring",
  visitHomeColor: "#86013A",
  visitHomeTextColor: "#ffffff",
};

const networkCategories: MobileMenuCategory[] = [
  ...roleCategories.map(category => ({
    ...category,
    items: category.items.map(item => ({
      ...item,
      href: "/network?role=" + item.href.slice("/hire/".length) + "#directory",
    })),
  })),
  {
    label: "Browse by city",
    subtitle: "Explore talent across India",
    avatar: "/avatar/5.webp",
    image: "/Talent-menu/Global-Staffing.webp",
    items: ["Bengaluru", "Pune", "Hyderabad", "Chennai", "Mumbai", "Noida", "Gurugram", "Coimbatore"]
      .map(label => ({ label, href: "/network?city=" + label + "#directory", icon: "globe" as const })),
  },
  {
    label: "Experience",
    subtitle: "Filter by years of experience",
    avatar: "/avatar/6.webp",
    image: "/Technology-Menu/Strategic-Advisory.webp",
    items: [2, 3, 5, 8, 10, 12].map(years => ({
      label: years + "+ years",
      href: "/network?years=" + years + "#directory",
      icon: "chart" as const,
    })),
  },
];

export const talentNavigation = [
  {
    label: "Network",
    heading: "Talent network",
    headingSubtitle: "Browse profiles by specialisation, city or experience",
    headingImage: "/Talent-menu/IT-and-Tech-Talent.webp",
    menu: {
      ...hireMenu,
      categories: networkCategories,
      visitHomeHref: "/network",
      visitHomeLabel: "View network",
      hoverColor: "#483495",
      activeItemBg: "#eee9ff",
      visitHomeColor: "#483495",
    },
  },
  {
    label: "Hire",
    heading: "Hire talent",
    headingSubtitle: "Explore hiring guides, staffing options and offshore markets",
    headingImage: "/Talent-menu/Talent-Solutions.webp",
    menu: hireMenu,
  },
] as const;
