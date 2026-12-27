import type { LucideIcon } from "lucide-react";
import {
  AppWindow, Award, Binary, Blocks, Bot, Boxes, BrainCircuit, BriefcaseBusiness,
  Building, Building2, Cable, CalendarDays, ChartColumn, ClipboardCheck,
  Cloud, CloudCog, CloudUpload, Code2, Compass, Contact, Cpu, Database,
  DatabaseZap, DraftingCompass, Earth, FilePenLine, Filter, Fingerprint,
  Flag, Gauge, GitBranch, GitMerge, Globe2, Handshake, Laptop, Layers,
  LayoutGrid, LayoutTemplate, LineChart, ListChecks, ListFilter, MapPin,
  Megaphone, MessageCircle, MessagesSquare, Milestone, Monitor, MonitorSmartphone,
  MousePointerClick, Network, Newspaper, Palette, PanelsTopLeft, Plug,
  RadioTower, RefreshCw, Rocket, Route, Scale, ScanSearch, Search, Send,
  Server, Settings2, Share2, ShieldCheck, Sparkles, Target, Terminal,
  Timer, TrendingUp, UserRoundCheck, UserRoundSearch, Users, Video, WandSparkles,
  Workflow, Zap
} from "lucide-react";

const palette = [
  ["#5026bc", "#e5d9ff", "#c2afff"],
  ["#a63212", "#ffe6ce", "#ffad88"],
  ["#006561", "#cefff0", "#72e5cf"],
  ["#9c195b", "#ffdfef", "#ffacd7"],
  ["#134cab", "#d6f2ff", "#98c6ff"],
  ["#814300", "#fff4c2", "#ffd962"]
];

const symbols: Record<string, [LucideIcon, number]> = {
  "TECHNOLOGY SERVICES": [Cpu, 0],
  "MARKETING SERVICES": [Megaphone, 1],
  "TALENT SOLUTIONS": [Users, 2],
  "Marketing Strategy & Consulting": [Compass, 0],
  "Go-to-Market Strategy": [Rocket, 1],
  "ICP & Buyer Personas": [Contact, 2],
  "Marketing Audits": [ClipboardCheck, 3],
  "Competitive Positioning": [Target, 4],
  "Demand & Lead Generation": [Filter, 1],
  "Account-Based Marketing": [Building2, 0],
  "LinkedIn Lead Generation": [Network, 1],
  "Outbound Outreach": [Send, 2],
  "Landing Pages & Nurture": [PanelsTopLeft, 3],
  "Attribution & Pipeline Reporting": [TrendingUp, 4],
  "Search & AI Visibility": [ScanSearch, 2],
  "Search Engine Optimization": [Search, 0],
  "Answer Engine Optimisation": [MessageCircle, 1],
  "Generative Engine Optimisation": [Sparkles, 2],
  "Local SEO": [MapPin, 3],
  "AI Marketing & Automation": [Bot, 3],
  "Lead Operations Automation": [Workflow, 5],
  "AI Content Operations": [FilePenLine, 0],
  "Reporting & Spend Guardrails": [ShieldCheck, 1],
  "Conversational AI": [MessagesSquare, 2],
  "CRM Integration": [Plug, 3],
  "Performance Marketing": [Zap, 4],
  "Paid Search": [MousePointerClick, 5],
  "Paid Social": [Megaphone, 0],
  "Landing Page Optimisation": [LayoutTemplate, 1],
  "Analytics & ROI Tracking": [LineChart, 2],
  "Brand & Digital Experience": [Palette, 5],
  "Brand Strategy & Identity": [Fingerprint, 4],
  "Website & UI/UX": [MonitorSmartphone, 5],
  "Social Media Management": [Share2, 0],
  "Content Strategy & Production": [Newspaper, 1],
  "Video Production": [Video, 2],
  "Contract Staffing": [BriefcaseBusiness, 0],
  "IT & Tech Contract Roles": [Laptop, 4],
  "Project-Based Staffing": [CalendarDays, 5],
  "Volume/Bulk Staffing": [Users, 0],
  "Cross-Border Contract Staffing (US)": [Globe2, 1],
  "RPO": [ListFilter, 1],
  "End-to-End Recruitment Outsourcing": [RefreshCw, 3],
  "On-Demand RPO": [Timer, 4],
  "Enterprise RPO": [Building, 5],
  "Permanent Hiring & Executive Search": [UserRoundSearch, 2],
  "Permanent Hiring": [UserRoundCheck, 1],
  "Executive Search": [Award, 2],
  "IT & Tech Talent": [Code2, 3],
  "Software Development Roles": [Terminal, 4],
  "ServiceNow & Enterprise Platform Talent": [Layers, 5],
  "Data & AI Talent": [BrainCircuit, 0],
  "DevOps & Cloud Talent": [CloudCog, 1],
  "HR Advisory": [Handshake, 4],
  "Hiring Assessments": [ListChecks, 3],
  "Background Verification": [ShieldCheck, 4],
  "Compensation Benchmarking": [Scale, 5],
  "Global Staffing": [Earth, 5],
  "US Contract Staffing": [Flag, 1],
  "Remote Team Building": [Monitor, 2],
  "Cross-Border Compliance Support": [ShieldCheck, 3],
  "Enterprise Platforms": [Blocks, 0],
  "ServiceNow": [GitBranch, 5],
  "SAP": [Boxes, 0],
  "Oracle Fusion": [Database, 1],
  "Salesforce": [Cloud, 2],
  "Microsoft Business Applications": [LayoutGrid, 3],
  "Enterprise Automation & Integration": [Cable, 4],
  "Digital Transformation": [WandSparkles, 1],
  "Application Modernisation": [AppWindow, 0],
  "Connected Experiences": [RadioTower, 1],
  "Process Automation": [Settings2, 2],
  "Delivery Foundations": [Layers, 3],
  "Data & AI": [BrainCircuit, 2],
  "Data Foundations": [DatabaseZap, 5],
  "Analytics & Reporting": [ChartColumn, 0],
  "AI Enablement": [Cpu, 1],
  "ML Operations": [Binary, 2],
  "Cloud & DevOps": [CloudCog, 3],
  "Cloud Transformation": [CloudUpload, 4],
  "DevOps & Delivery": [GitMerge, 5],
  "Platform Engineering": [Server, 0],
  "Reliability & Cost": [Gauge, 1],
  "Strategic Advisory": [Compass, 4],
  "Strategy & Roadmap": [Route, 3],
  "Architecture & Leadership": [DraftingCompass, 4],
  "Vendor & Platform Decisions": [ListChecks, 5],
  "Transformation Planning": [Milestone, 0],
};

export function ServiceMark({ label, size = 28 }: { label: string; size?: number }) {
  const [Icon, tone] = symbols[label.toUpperCase()] ?? symbols[label] ?? [Layers, 0];
  const [color, light, dark] = palette[tone];
  const large = size !== 28;
  return (
    <span aria-hidden="true" className={large ? "service-mark service-emblem" : "service-mark"}
      style={{
        width: size, height: size, color,
        animationDelay: -tone * .42 + "s",
        backgroundColor: large ? undefined : light
      }}>
      {large && <>
        <span style={{backgroundColor: dark, borderRadius: [
          "50% 50% 12% 50%", "50% 50% 14% 14%", "50%", "10% 50%", "50% 10%", "20% 50% 50%"
        ][tone]}} />
        <i style={{backgroundColor: palette[(tone + 3) % palette.length][2]}} />
      </>}
      <Icon size={Math.round(size * (large ? .68 : .61))} strokeWidth={large ? 2.05 : 1.85} />
    </span>
  );
}
