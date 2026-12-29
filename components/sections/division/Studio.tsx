"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search, RotateCcw } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import c from "./Studio.module.css";

const plans = [
  [
    "Discovery",
    "YouTube",
    "Meta",
    "LinkedIn",
    "Win the second look",
    "Show the product solving one recognisable problem. Run two openings against the same audience, then compare how many people come back to the product page.",
    "Returning visitors ÷ first-time visitors",
  ],
  [
    "Intent",
    "Google",
    "LinkedIn",
    "Meta",
    "Buy the right searches",
    "Separate brand searches from category searches. Send each to its own page and ask sales which enquiries were worth a call.",
    "Media spend ÷ qualified enquiries",
  ],
  [
    "Retention",
    "WhatsApp",
    "Shopify",
    "Meta",
    "Find the reorder window",
    "Group customers by first purchase. Test a reminder near the usual reorder date against a group that receives no reminder.",
    "Repeat buyers ÷ buyers in the group",
  ],
];
const queries = [
  [
    "Cost",
    "How much does an ERP migration cost?",
    "A cost breakdown",
    "Separate licences, data clean-up, testing and support. Show which costs change with the number of users.",
  ],
  [
    "Comparison",
    "Should we upgrade our ERP or replace it?",
    "A decision guide",
    "Compare the two routes against downtime, old integrations and training. Include a scenario where keeping the current system makes sense.",
  ],
  [
    "Proof",
    "Can we switch without missing payroll?",
    "A migration case study",
    "Document the parallel payroll run, how discrepancies were resolved and who approved the switch.",
  ],
];
export function Strategy() {
  const [i, set] = useState(0),
    [q, pick] = useState(0);
  const plan = plans[i];
  return (
    <>
      <section className={c.paper}>
        <div className={c.frame}>
          <small>Media planning</small>
          <h2>Which channel earns the next rupee?</h2>
          <div className={c.split}>
            <div>
              {plans.map(([name], j) => (
                <button
                  className={c.row}
                  key={name}
                  aria-pressed={j === i}
                  onClick={() => set(j)}
                >
                  0{j + 1}　{name}
                  <ArrowUpRight />
                </button>
              ))}
            </div>
            <div className={c.plan} key={i}>
              <div className={c.logos}>
                {plan.slice(1, 4).map((x) => (
                  <span key={x}>
                    <BrandLogo label={x} size={25} />
                    {x}
                  </span>
                ))}
              </div>
              <h3>{plan[4]}</h3>
              <p>{plan[5]}</p>
              <b>{plan[6]}</b>
            </div>
          </div>
        </div>
      </section>
      <section className={c.frame}>
        <div className={c.split}>
          <div>
            <small>SEO & AI search</small>
            <h2>Before buyers talk to sales, they search.</h2>
            <p>
              We turn questions from your sales calls into pages that people can
              find, compare and cite. See how a single ERP project can lead to
              three different search journeys.
            </p>
            <Link href="/marketing/services/search-ai-visibility/seo">
              Explore search strategy ↗
            </Link>
          </div>
          <div className={c.search}>
            <div className={c.tabs}>
              {queries.map(([x], j) => (
                <button key={x} aria-pressed={j === q} onClick={() => pick(j)}>
                  {x}
                </button>
              ))}
            </div>
            <div key={q} className={c.answer}>
              <b>
                <Search />
                {queries[q][1]}
              </b>
              <h3>{queries[q][2]}</h3>
              <p>{queries[q][3]}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
const stages = [
  [
    "Search ad",
    "A buyer requests a product walkthrough",
    "Save the search term, landing page and campaign with the enquiry. Match the email to existing records so one buyer counts once.",
  ],
  [
    "Sales desk",
    "The right team gets the lead",
    "Route by product and territory. Assign an owner and flag unanswered requests so the buyer gets a response.",
  ],
  [
    "CRM",
    "Sales qualifies the opportunity",
    "Record the use case, next meeting and reasons for declining a lead. Ask which problem the buyer needs to solve before scheduling a call.",
  ],
  [
    "Media review",
    "The next budget reflects the sale",
    "Compare won customers with spend by campaign. A more expensive lead can still cost less to convert.",
  ],
];
export function Operations() {
  const [stage, select] = useState(0),
    [spend, budget] = useState(120000),
    [count, total] = useState(20),
    [wins, close] = useState(4);
  const money = (v: number) => "₹" + Math.round(v).toLocaleString("en-IN");
  return (
    <section className={c.paper}>
      <div className={c.frame}>
        <small>Marketing operations　 /　 Lead tracking</small>
        <h2>What happens after a buyer gets in touch?</h2>
        <div className={c.track}>
          {stages.map(([x], j) => (
            <button
              key={x}
              onClick={() => select(j)}
              aria-pressed={j === stage}
            >
              {x}
            </button>
          ))}
          <i style={{ width: stage * 25 + 12.5 + "%" }} />
        </div>
        <div className={c.detail} key={stage}>
          <h3>{stages[stage][1]}</h3>
          <p>{stages[stage][2]}</p>
        </div>
        <div className={c.tool}>
          <div>
            <small>Campaign calculator</small>
            <h3>Cost per new customer</h3>
            {(
              [
                ["Campaign spend", spend, 10000, 1000000, 5000, budget],
                [
                  "Sales opportunities",
                  count,
                  1,
                  100,
                  1,
                  (v: number) => {
                    total(v);
                    close(Math.min(v, wins));
                  },
                ],
                ["Customers won", wins, 0, count, 1, close],
              ] as const
            ).map(([label, v, min, max, step, update]) => (
              <label key={label}>
                {label}
                <b>{min === 10000 ? money(v) : v}</b>
                <input
                  type="range"
                  value={v}
                  min={min}
                  max={max}
                  step={step}
                  onChange={(e) => update(+e.target.value)}
                />
              </label>
            ))}
            <button
              onClick={() => {
                budget(120000);
                total(20);
                close(4);
              }}
            >
              <RotateCcw size={16} /> Restart journey
            </button>
          </div>
          <div className={c.result} aria-live="polite">
            <small>Media spend per win</small>
            <strong>{wins ? money(spend / wins) : "—"}</strong>
            <div>
              <i style={{ width: (100 * wins) / count + "%" }} />
            </div>
            <b>{+((100 * wins) / count).toFixed(1)}% close rate</b>
            <p>
              {wins === count
                ? "All opportunities won."
                : wins
                  ? "One more win would bring the cost to " +
                    money(spend / (wins + 1)) +
                    "."
                  : "Add a win to calculate the cost."}
            </p>
            <small>Excludes sales and overhead costs</small>
          </div>
        </div>
      </div>
    </section>
  );
}
