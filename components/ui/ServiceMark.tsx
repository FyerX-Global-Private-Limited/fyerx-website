import type { LucideIcon } from "lucide-react";
import {
  AppWindow, Award, Binary, Boxes, BrainCircuit, Building, Building2, Cable,
  CalendarDays, ChartColumn, ClipboardCheck, Cloud, CloudCog, CloudUpload, Contact,
  Cpu, Database, DatabaseZap, DraftingCompass, FilePenLine, Fingerprint, Flag,
  Gauge, GitBranch, GitMerge, Globe2, Laptop, Layers, LayoutGrid, LayoutTemplate,
  LineChart, ListChecks, MapPin, Megaphone, MessageCircle, MessagesSquare,
  Milestone, Monitor, MonitorSmartphone, MousePointerClick, Network, Newspaper,
  PanelsTopLeft, Plug, RadioTower, RefreshCw, Rocket, Route, Scale, Search, Send,
  Server, Settings2, Share2, ShieldCheck, Sparkles, Target, Terminal, Timer,
  TrendingUp, UserRoundCheck, Users, Video, Workflow
} from "lucide-react";

const symbols: Record<string, [LucideIcon, number]> = {
  "Go-to-Market Strategy": [Rocket, 1],
  "ICP & Buyer Personas": [Contact, 2],
  "Marketing Audits": [ClipboardCheck, 3],
  "Competitive Positioning": [Target, 4],
  "Account-Based Marketing": [Building2, 0],
  "LinkedIn Lead Generation": [Network, 1],
  "Outbound Outreach": [Send, 2],
  "Landing Pages & Nurture": [PanelsTopLeft, 3],
  "Attribution & Pipeline Reporting": [TrendingUp, 4],
  "Search Engine Optimization": [Search, 0],
  "Answer Engine Optimisation": [MessageCircle, 1],
  "Generative Engine Optimisation": [Sparkles, 2],
  "Local SEO": [MapPin, 3],
  "Lead Operations Automation": [Workflow, 5],
  "AI Content Operations": [FilePenLine, 0],
  "Reporting & Spend Guardrails": [ShieldCheck, 1],
  "Conversational AI": [MessagesSquare, 2],
  "CRM Integration": [Plug, 3],
  "Paid Search": [MousePointerClick, 5],
  "Paid Social": [Megaphone, 0],
  "Landing Page Optimisation": [LayoutTemplate, 1],
  "Analytics & ROI Tracking": [LineChart, 2],
  "Brand Strategy & Identity": [Fingerprint, 4],
  "Website & UI/UX": [MonitorSmartphone, 5],
  "Social Media Management": [Share2, 0],
  "Content Strategy & Production": [Newspaper, 1],
  "Video Production": [Video, 2],
  "IT & Tech Contract Roles": [Laptop, 4],
  "Project-Based Staffing": [CalendarDays, 5],
  "Volume/Bulk Staffing": [Users, 0],
  "Cross-Border Contract Staffing (US)": [Globe2, 1],
  "End-to-End Recruitment Outsourcing": [RefreshCw, 3],
  "On-Demand RPO": [Timer, 4],
  "Enterprise RPO": [Building, 5],
  "Permanent Hiring": [UserRoundCheck, 1],
  "Executive Search": [Award, 2],
  "Software Development Roles": [Terminal, 4],
  "ServiceNow & Enterprise Platform Talent": [Layers, 5],
  "Data & AI Talent": [BrainCircuit, 0],
  "DevOps & Cloud Talent": [CloudCog, 1],
  "Hiring Assessments": [ListChecks, 3],
  "Background Verification": [ShieldCheck, 4],
  "Compensation Benchmarking": [Scale, 5],
  "US Contract Staffing": [Flag, 1],
  "Remote Team Building": [Monitor, 2],
  "Cross-Border Compliance Support": [ShieldCheck, 3],
  "ServiceNow": [GitBranch, 5],
  "SAP": [Boxes, 0],
  "Oracle Fusion": [Database, 1],
  "Salesforce": [Cloud, 2],
  "Microsoft Business Applications": [LayoutGrid, 3],
  "Enterprise Automation & Integration": [Cable, 4],
  "Application Modernisation": [AppWindow, 0],
  "Connected Experiences": [RadioTower, 1],
  "Process Automation": [Settings2, 2],
  "Delivery Foundations": [Layers, 3],
  "Data Foundations": [DatabaseZap, 5],
  "Analytics & Reporting": [ChartColumn, 0],
  "AI Enablement": [Cpu, 1],
  "ML Operations": [Binary, 2],
  "Cloud Transformation": [CloudUpload, 4],
  "DevOps & Delivery": [GitMerge, 5],
  "Platform Engineering": [Server, 0],
  "Reliability & Cost": [Gauge, 1],
  "Strategy & Roadmap": [Route, 3],
  "Architecture & Leadership": [DraftingCompass, 4],
  "Vendor & Platform Decisions": [ListChecks, 5],
  "Transformation Planning": [Milestone, 0],
};

// Each mark is a pair of interlocking silhouettes with cut lines at menu scale.
type Artwork = [tone: number, base: string, foreground: string, cuts?: string];
const artwork: Record<string, Artwork> = {
  "Talent Solutions": [2,
    "M19 6a5 5 0 1 0 .01 0M13 26v-4c0-7 17-7 17 0v4Z",
    "M11 4a6 6 0 1 0 .01 0M2 28v-4c0-9 19-9 19 0v4Z"],
  "Contract Staffing": [0,
    "M5 3h15l5 5v19H5Z",
    "M10 30l2-7L26 9l5 5-14 14Z",
    "M9 9h9M9 14h6M13 23l4 4M24 12l4 4"],
  "RPO": [1,
    "M9 14h14l-4 6h-6Z",
    "M13 22h6v5l-6 3ZM3 4h26l-5 7H8Z"],
  "Permanent Hiring & Executive Search": [2,
    "M13 3a6 6 0 1 0 .01 0M2 28v-4c0-10 22-10 22 0v4Z",
    "M23 13l8 3v5q0 6-8 10-8-4-8-10v-5Z",
    "M19.5 21l2.5 2.5 5-5"],
  "IT & Tech Talent": [4,
    "M3 5h26v19H3Z",
    "M1 25h30l-3 3H4ZM3 5h26v4H3Z",
    "M11 13l-3 3 3 3M21 13l3 3-3 3M17 12l-2 8"],
  "HR Advisory": [3,
    "M2 4h22v16H10l-6 5v-5H2Z",
    "M11 13h19v13h-3v5l-6-5H11Z",
    "M7 9h10M16 18h9M16 22h5"],
  "Global Staffing": [5,
    "M16 3a13 13 0 1 0 .01 0",
    "M3 15h26v2H3ZM16 3a13 13 0 0 0 0 26q-10-13 0-26",
    "M16 4q-12 12 0 24M16 4q12 12 0 24M6 10h20M6 22h20"],
  "Technology Services": [4,"M2 10L16 2l14 8v13l-14 8-14-8Z","M16 17l14-7v13l-14 8Z","M3 10l13 7 13-7M16 17v12"],
  "Enterprise Platforms": [0,"M2 21l14-8 14 8-14 8ZM2 15l14-8 14 8-14 8Z","M2 10l14-8 14 8-14 8Z","M3 11l13 7 13-7M3 17l13 7 13-7"],
  "Digital Transformation": [1,"M2 8h17V3l10 9-10 9v-6H2Z","M30 24H13v6L3 21l10-9v6h17Z"],
  "Data & AI": [2,"M3 5h7v22H3ZM13 12h7v15h-7ZM23 18h6v9h-6Z","M21 1q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z"],
  "Cloud & DevOps": [4,"M8 24a7 7 0 0 1 0-14 9 9 0 0 1 17 3 6 6 0 0 1 0 11Z","M12 20l8-8 8 8h-5v9h-6v-9Z"],
  "Strategic Advisory": [3,"M16 2a14 14 0 1 0 .01 0","M8 24l5-11L24 8l-5 11Z","M13 13l6 6"],
  "Marketing Services": [3,"M3 11h8l16-8v23l-16-8H3Z","M6 18h6l3 10H9ZM11 11l16-8v23l-16-8Z"],
  "Marketing Strategy & Consulting": [0,"M15 4a13 13 0 1 0 .01 0","M14 16L24 6V2h6v6h-4L16 18Z","M15 10a7 7 0 1 0 7 7"],
  "Demand & Lead Generation": [1,"M2 4h28L19 18v9l-6 3V18Z","M2 4h28l-6 8H8Z","M10 14h12"],
  "Search & AI Visibility": [2,"M13 2a11 11 0 1 0 .01 0M13 7a6 6 0 1 0 .01 0","M18 22l4-4 9 9-4 4Z"],
  "AI Marketing & Automation": [3,"M2 6h20v21H2Z","M21 1q1 10 11 11-10 1-11 11-1-10-11-11Q20 11 21 1","M6 18h7M6 22h10"],
  "Performance Marketing": [4,"M3 20h6v9H3ZM13 15h6v14h-6ZM23 11h6v18h-6Z","M3 14L12 5l5 4 6-6h-4V1h11v10h-3V6L17 15l-5-4-6 6Z"],
  "Brand & Digital Experience": [5,"M2 6h19v20H2Z","M20 5a11 11 0 1 0 .01 0","M11 6v20"],
  "Start date": [1,"M3 6h26v22H3Z","M3 6h26v7H3ZM8 3h3v6H8ZM21 3h3v6h-3Z","M11 20l3 3 7-7"],
  "Work location": [2,"M5 21h22l4 8H1Z","M16 2A10 10 0 0 0 6 12q0 6 10 15 10-9 10-15A10 10 0 0 0 16 2M16 8a4 4 0 1 0 .01 0"],
  "Experience level": [0,"M6 14h20v10q-10 8-20 0Z","M1 11l15-8 15 8-15 8ZM28 12h2v11h-2Z"],
  "Business applications": [3,"M3 3h11v11H3ZM18 18h11v11H18Z","M18 3h11v11H18ZM3 18h11v11H3Z"],
  "Development tools": [4,"M2 5h28v22H2Z","M2 5h28v6H2Z","M7 15l4 4-4 4M15 23h8"],
  "Cloud & data skills": [2,"M8 23a7 7 0 0 1 0-14 9 9 0 0 1 17 3 6 6 0 0 1 0 11Z","M12 17q9-6 18 0v11q-9 5-18 0Z","M13 19q8 4 16 0M13 24q8 4 16 0"],
  "Hiring models": [3,"M2 5h19v14H2Z","M11 13h19v14H11Z","M6 10h9M16 18h9M16 22h5"],
  "Offshore by country": [4,"M15 4a13 13 0 1 0 .01 0","M3 13l10-1L26 2l-3 10h8l-9 5-5 13-3-11Z"],
  "Hiring plan": [5,"M3 4h10l4 4h12v19H3Z","M2 12h29l-4 16H5Z","M9 18h14M9 22h8"],
  "Platform consultants": [2,"M2 4h27v20H2Z","M21 10a5 5 0 1 0 .01 0M12 30q0-10 9-9 9 0 9 9Z","M6 9h7M6 14h4"],
  "Engineering teams": [0,"M3 3h26v26H3Z","M10 10h12v12H10Z","M7 7h6v6M25 25h-6v-6M8 24l4-4M20 12l4-4"],
  "Data & AI specialists": [1,"M3 21l13-8 13 8-13 8ZM3 14l13-8 13 8-13 8Z","M20 1q1 9 10 10-9 1-10 10-1-9-10-10Q19 10 20 1"],
};

const inks = [
  ["#aa8aff", "#5130bd"], ["#ff9c69", "#c44219"], ["#45ceba", "#006965"],
  ["#ff89ba", "#ae165d"], ["#6abaff", "#224cbe"], ["#ffc643", "#a54a08"]
];

export function ServiceMark({ label, size = 28 }: { label: string; size?: number }) {
  const mark = artwork[label] ?? artwork[label.replace(/\w+/g, word =>
    word[0].toUpperCase() + word.slice(1).toLowerCase()
  )];
  if (mark) {
    const [tone, base, foreground, cuts] = mark;
    const [light, ink] = inks[tone];
    return (
      <svg aria-hidden="true" className="service-art" viewBox="0 0 32 32"
        width={size} height={size} style={{ animationDelay: -tone * .6 + "s" }}>
        <path fill={light} fillRule="evenodd" d={base} />
        <g>
          <path fill={ink} fillRule="evenodd" d={foreground} />
          {cuts && <path fill="none" stroke="white" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" d={cuts} />}
        </g>
      </svg>
    );
  }

  const [Icon, tone] = symbols[label] ?? [Layers, 0];
  const [light, ink] = inks[tone];
  return <Icon aria-hidden="true" className="service-detail" size={size * .8}
    strokeWidth={1.9} color={ink} fill={light} fillOpacity={.26} />;
}
