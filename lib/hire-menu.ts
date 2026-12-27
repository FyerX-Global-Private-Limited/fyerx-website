import type { MobileMenuCategory } from "@/components/layout/shared/MobileMegaMenuSection";
import {
  AlarmClock, AppWindow, ArrowRightLeft, BadgeCheck, Binary, Blocks, BookOpenCheck,
  Boxes, BrainCircuit, BriefcaseBusiness, Building2, CalendarCheck, CalendarClock,
  CalendarDays, CalendarRange, ChartNoAxesCombined, CircuitBoard, CloudCog, CodeXml,
  Coins, Compass, Container, Database, FileSignature, FolderKanban, Globe2,
  GraduationCap, Handshake, Headset, IdCard, Layers3, LifeBuoy, ListChecks,
  MapPinned, MessagesSquare, Microscope, Network, PanelsTopLeft,
  Puzzle, ReceiptText, ScanSearch, Server, ShieldCheck, Smartphone,
  Sparkles, SquareTerminal, UsersRound, UserRoundPlus,
  UserRoundSearch, WalletCards, Workflow, type LucideIcon,
} from "lucide-react";

function role(label: string, slug: string, offshore: string, icon: LucideIcon) {
  return { label, href: "/hire/" + slug, offshore, icon };
}

function solution(label: string, slug: string, icon: LucideIcon) {
  return { label, href: "/offshore-staffing/" + slug, icon };
}

function filter(field: "q" | "availability" | "city" | "years", value: string, icon: LucideIcon, label = value) {
  return { label, href: "/network?" + field + "=" + encodeURIComponent(value) + "#directory", icon };
}

const networkCategories: MobileMenuCategory[] = [
  {
    label: "Start date", subtitle: "Filter by notice period",
    tile: CalendarClock, tint: "#ffe1ae", iconColor: "#a34509",
    prompt: "When can the person join?",
    items: [
      filter("availability", "Immediate", AlarmClock, "Immediately"),
      filter("availability", "Within 30 days", CalendarCheck),
      filter("availability", "31–60 days", CalendarRange, "In 31–60 days"),
      filter("availability", "Over 60 days", CalendarDays, "After 60 days"),
      filter("availability", "Ask FyerX", MessagesSquare, "Date to confirm"),
    ],
  },
  {
    label: "Work location", subtitle: "Eight cities across India",
    tile: MapPinned, tint: "#bcebe4", iconColor: "#00685e",
    prompt: "Where is your team based?",
    items: ["Bengaluru", "Chennai", "Coimbatore", "Gurugram", "Hyderabad", "Mumbai", "Noida", "Pune"]
      .map(city => filter("city", city, Building2)),
  },
  {
    label: "Experience level", subtitle: "Set a minimum in years",
    tile: GraduationCap, tint: "#d8cbff", iconColor: "#5335a4",
    prompt: "How much experience does the role need?",
    items: [2, 3, 5, 8, 10, 12].map(years => filter("years", String(years), ChartNoAxesCombined, years + "+ years")),
  },
  {
    label: "Business applications", subtitle: "Find hands-on module experience",
    tile: Puzzle, tint: "#ffcfdf", iconColor: "#9f2052",
    prompt: "Which module is in scope?",
    items: [
      filter("q", "ITSM", LifeBuoy, "ServiceNow ITSM"),
      filter("q", "CMDB", Boxes, "ServiceNow CMDB"),
      filter("q", "SAP FI", Coins, "SAP Finance"),
      filter("q", "ABAP", SquareTerminal, "SAP ABAP"),
      filter("q", "Sales Cloud", WalletCards, "Salesforce Sales Cloud"),
      filter("q", "Apex", CodeXml, "Salesforce Apex"),
      filter("q", "Workday Studio", Workflow),
      filter("q", "Oracle Fusion", Layers3),
    ],
  },
  {
    label: "Development tools", subtitle: "Languages, frameworks & testing",
    tile: SquareTerminal, tint: "#c6e1ff", iconColor: "#194e98",
    prompt: "What does your team build with?",
    items: [
      filter("q", "React", PanelsTopLeft), filter("q", "Node.js", Server),
      filter("q", "Spring Boot", Blocks), filter("q", "Python", Binary),
      filter("q", "TypeScript", CodeXml), filter("q", "Flutter", Smartphone),
      filter("q", "Playwright", ScanSearch), filter("q", "Selenium", ListChecks),
    ],
  },
  {
    label: "Cloud & data skills", subtitle: "Infrastructure, storage & AI",
    tile: CloudCog, tint: "#def0a5", iconColor: "#45631b",
    prompt: "Which technology should they know?",
    items: [
      filter("q", "AWS", CloudCog), filter("q", "Azure", Server),
      filter("q", "Kubernetes", Container), filter("q", "Terraform", Layers3),
      filter("q", "Snowflake", Database), filter("q", "Power BI", ChartNoAxesCombined),
      filter("q", "PyTorch", BrainCircuit), filter("q", "RAG", BookOpenCheck),
    ],
  },
];

const hireCategories: MobileMenuCategory[] = [
  {
    label: "Hiring models", subtitle: "Permanent, contract or team",
    tile: Handshake, tint: "#ffcede", iconColor: "#941548",
    prompt: "Who will employ and manage the team?",
    items: [
      solution("Permanent placement (FTE)", "permanent-recruitment", IdCard),
      solution("Contract to hire (C2H)", "contract-to-hire", ArrowRightLeft),
      solution("Contract staffing (C2C)", "contract-staffing", FileSignature),
      solution("IT staff augmentation", "it-staff-augmentation", UserRoundPlus),
      solution("Dedicated teams", "dedicated-development-teams", UsersRound),
      solution("Recruitment outsourcing", "recruitment-process-outsourcing", Workflow),
    ],
  },
  {
    label: "Offshore by country", subtitle: "Plan overlap with India",
    tile: Globe2, tint: "#cce4ff", iconColor: "#175499",
    prompt: "Where is the hiring team based?",
    items: [
      ["United States", "us"], ["United Kingdom", "uk"], ["Australia", "au"], ["Canada", "ca"],
      ["United Arab Emirates", "ae"], ["Singapore", "sg"], ["Germany", "de"], ["Netherlands", "nl"],
    ].map(([label, country]) => ({ label, href: "/" + country + "/offshore-it-staffing", icon: Compass })),
  },
  {
    label: "Hiring plan", subtitle: "Budget, team size & partners",
    tile: FolderKanban, tint: "#ffe3a7", iconColor: "#8b4900",
    prompt: "What do you need to plan?",
    items: [
      solution("Estimate staffing costs", "cost-calculator", ReceiptText),
      solution("Build a project team", "team-builder", UsersRound),
      solution("Choose a staffing partner", "staffing-partners", BadgeCheck),
      { label: "Share a hiring brief", href: "/contact?form=talent", icon: MessagesSquare },
    ],
  },
  {
    label: "Platform consultants", subtitle: "ERP, CRM & service delivery",
    tile: BriefcaseBusiness, tint: "#c1efe0", iconColor: "#086755",
    prompt: "Enterprise hiring guides",
    items: [
      role("ServiceNow developers", "servicenow-developers", "servicenow", Workflow),
      role("SAP consultants", "sap-consultants", "sap", Boxes),
      role("Salesforce developers", "salesforce-developers", "salesforce", Headset),
      role("Oracle consultants", "oracle-consultants", "oracle", Database),
      role("Workday consultants", "workday-consultants", "workday", IdCard),
    ],
  },
  {
    label: "Engineering teams", subtitle: "Software, cloud & security",
    tile: CircuitBoard, tint: "#dcd1ff", iconColor: "#513397",
    prompt: "Engineering hiring guides",
    items: [
      role("Full-stack developers", "full-stack-developers", "full-stack", Layers3),
      role("Backend developers", "backend-developers", "backend", Server),
      role("Frontend developers", "frontend-developers", "frontend", AppWindow),
      role("Mobile developers", "mobile-developers", "mobile", Smartphone),
      role("Java developers", "java-developers", "java", CodeXml),
      role("QA automation engineers", "qa-automation-engineers", "qa-automation", ListChecks),
      role("Cloud architects", "cloud-architects", "cloud", CloudCog),
      role("DevOps engineers", "devops-engineers", "devops", Network),
      role("Cybersecurity engineers", "cybersecurity-engineers", "cybersecurity", ShieldCheck),
    ],
  },
  {
    label: "Data & AI specialists", subtitle: "Reporting, modelling & LLMs",
    tile: BrainCircuit, tint: "#ffcbb7", iconColor: "#9a3615",
    prompt: "Data and AI hiring guides",
    items: [
      role("Data scientists", "data-scientists", "data-science", Microscope),
      role("Data engineers", "data-engineers", "data-engineering", Database),
      role("Data analysts", "data-analysts", "data-analytics", ChartNoAxesCombined),
      role("Machine learning engineers", "machine-learning-engineers", "ai-ml", Binary),
      role("Generative AI engineers", "generative-ai-engineers", "generative-ai", Sparkles),
      role("NLP engineers", "nlp-engineers", "nlp", MessagesSquare),
    ],
  },
];

export const talentNavigation = [
  {
    label: "Network",
    heading: "Talent network",
    headingSubtitle: "Find profiles by availability, location or specific skills.",
    headingSymbol: UserRoundSearch,
    menu: {
      categories: networkCategories,
      visitHomeHref: "/network",
      visitHomeLabel: "All profiles",
      hoverColor: "#483495",
      activeItemBg: "#eee9ff",
      visitHomeColor: "#483495",
      visitHomeTextColor: "#ffffff",
    },
  },
  {
    label: "Hire",
    heading: "Hire talent",
    headingSubtitle: "Choose how to hire in India or open a role-specific guide.",
    headingSymbol: BriefcaseBusiness,
    menu: {
      categories: hireCategories,
      visitHomeHref: "/offshore-staffing",
      visitHomeLabel: "Offshore staffing",
      hoverColor: "#730031",
      activeItemBg: "#fce8ef",
      visitHomeColor: "#86013A",
      visitHomeTextColor: "#ffffff",
    },
  },
] as const;
