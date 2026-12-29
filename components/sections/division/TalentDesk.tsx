"use client";
import Link from "next/link";
import { useState } from "react";
import { roles } from "@/lib/network/roles";
import c from "./Studio.module.css";
const projects = [
  [
    "SAP S/4HANA",
    "Close the books after migration",
    "A finance lead signs off posting rules. An integration engineer tests bank messages. A data specialist matches opening balances to the old ledger.",
    "Reconcile a sample company code and explain every difference to finance.",
  ],
  [
    "Salesforce",
    "Move leads from marketing to sales",
    "A CRM architect defines ownership. A developer builds assignment rules. A QA engineer checks duplicate accounts and territories.",
    "Run a test enquiry through the CRM and verify the right account owner receives it once.",
  ],
  [
    "ServiceNow",
    "Move approvals out of email",
    "A process owner defines who can approve. A developer builds the workflow. An integration engineer connects the employee directory.",
    "Demonstrate an approval, a rejection and a missing manager without losing the request.",
  ],
];
export function TalentDesk() {
  const [query, search] = useState(""),
    [active, set] = useState(0);
  const found = roles.filter((r) =>
    [r.title, ...r.skills, ...r.technologies]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const project = projects[active];
  return (
    <section className={c.green}>
      <div className={c.frame}>
        <small>Global workforce planning</small>
        <h2>Who needs to be in the room?</h2>
        <div className={c.split}>
          <div>
            <div className={c.tabs}>
              {projects.map(([label], j) => (
                <button
                  aria-pressed={active === j}
                  key={label}
                  onClick={() => set(j)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div key={active} className={c.detailText}>
              <h3>{project[1]}</h3>
              <p>{project[2]}</p>
              <b>First month assignment</b>
              <p>{project[3]}</p>
            </div>
            <Link href="/offshore-staffing/team-builder">Build a project team ↗</Link>
          </div>
          <div className={c.search}>
            <small>FyerX talent network</small>
            <h3>Find a specialist</h3>
            <input
              aria-label="Search roles or skills"
              type="search"
              placeholder="Try SAP, Apex or cloud"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {found.slice(0, 4).map((r) => (
              <Link key={r.slug} href={"/network?role=" + r.slug + "#directory"}>
                {r.title}
                <span>↗</span>
              </Link>
            ))}
            {!found.length && (
              <div>
                No match yet. Try another skill or share a role with our team.
              </div>
            )}
            <Link
              href={
                query
                  ? "/network?q=" + encodeURIComponent(query) + "#directory"
                  : "/network"
              }
            >
              Explore the network →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
