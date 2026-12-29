import type {Offering} from "@/data/offshore";
import {findRole} from "@/lib/network/roles";

const staffingPages: Record<string, string> = {
  "/offshore-staffing": "Offshore IT Staffing Services in India",
  "/offshore-staffing/permanent-recruitment": "Permanent Recruitment Services in India",
  "/offshore-staffing/contract-to-hire": "Contract-to-Hire Staffing Services in India",
  "/offshore-staffing/contract-staffing": "IT Contract Staffing Services in India",
  "/offshore-staffing/dedicated-development-teams": "Hire Dedicated Development Teams in India",
  "/offshore-staffing/it-staff-augmentation": "IT Staff Augmentation Services in India",
  "/offshore-staffing/recruitment-process-outsourcing": "Recruitment Process Outsourcing (RPO) in India",
  "/offshore-staffing/staffing-partners": "IT Staffing Partners for Recruitment Agencies",
  "/us/offshore-it-staffing": "Offshore IT Staffing Services for US Companies",
  "/uk/offshore-it-staffing": "Offshore IT Staffing for UK Companies",
  "/au/offshore-it-staffing": "Offshore IT Staffing for Australian Companies",
  "/ca/offshore-it-staffing": "Offshore IT Staffing for Canadian Companies",
  "/ae/offshore-it-staffing": "Offshore IT Staffing for UAE Companies",
  "/sg/offshore-it-staffing": "Offshore IT Staffing for Singapore Companies",
  "/de/offshore-it-staffing": "Offshore IT Staffing for German Companies",
  "/nl/offshore-it-staffing": "Offshore IT Staffing for Dutch Companies",
  "/offshore-staffing/cost-calculator": "Offshore Developer Cost Calculator for India",
  "/offshore-staffing/team-builder": "Offshore Software Development Team Planner"
};

export function roleName(title: string) {
  return title.replace(/(^|[ -])[a-z]/g, part => part.toUpperCase());
}

export function staffingTitle(page: Offering) {
  const role = page.role && findRole(page.role);
  if (role) {
    const market = page.us ? "for US Companies" : "in India";
    return `Hire Offshore ${roleName(role.title)} ${market} | FyerX`;
  }
  return (staffingPages[page.path] ?? page.label) + " | FyerX";
}

const skillRoles: Record<string,string> = {
  "ITSM": "ServiceNow ITSM Consultants",
  "CMDB": "ServiceNow CMDB Consultants",
  "SAP FI": "SAP FI Consultants",
  "ABAP": "SAP ABAP Developers",
  "Sales Cloud": "Salesforce Sales Cloud Consultants",
  "Apex": "Salesforce Apex Developers",
  "Workday Studio": "Workday Integration Developers",
  "Oracle Fusion": "Oracle Fusion Consultants",
  "React": "React Developers",
  "Node.js": "Node.js Developers",
  "Spring Boot": "Spring Boot Developers",
  "Python": "Python Developers",
  "TypeScript": "TypeScript Developers",
  "Flutter": "Flutter Developers",
  "Playwright": "Playwright Test Engineers",
  "Selenium": "Selenium Automation Engineers",
  "AWS": "AWS Cloud Engineers",
  "Azure": "Azure Cloud Engineers",
  "Kubernetes": "Kubernetes Engineers",
  "Terraform": "Terraform Engineers",
  "Snowflake": "Snowflake Developers",
  "Power BI": "Power BI Developers",
  "PyTorch": "PyTorch Engineers",
  "RAG": "RAG Engineers",
  "Java": "Java Developers",
  "SAP": "SAP Consultants",
  "ServiceNow": "ServiceNow Developers",
  "Salesforce": "Salesforce Developers"
};

const cities = ["Bengaluru", "Chennai", "Coimbatore", "Gurugram", "Hyderabad", "Mumbai", "Noida", "Pune"];

export function networkTitle(params:Record<string,string|string[]|undefined>) {
  const role = typeof params.role === "string" && findRole(params.role);
  const query = typeof params.q === "string" && params.q.trim().toLowerCase();
  const skill = query && Object.keys(skillRoles).find(name => name.toLowerCase() === query);
  const city = cities.find(name => name === params.city);
  const target = role ? roleName(role.title) : skill ? skillRoles[skill] : "IT Professionals";
  if (city || role || skill) return `Hire ${target} in ${city ?? "India"} | FyerX`;
  if (params.availability === "Immediate") return "Hire IT Professionals Available Immediately in India | FyerX";
  if (params.years && typeof params.years === "string" && /^\d{1,2}$/.test(params.years)) {
    return `Hire IT Professionals with ${params.years}+ Years of Experience | FyerX`;
  }
  return "Hire IT Professionals & Software Developers in India | FyerX";
}
