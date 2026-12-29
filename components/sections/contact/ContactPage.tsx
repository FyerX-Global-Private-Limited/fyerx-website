"use client";

import { useState, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight as ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import c from "./Contact.module.css";
import {
  BRAND,
  ContactEnquiryForm,
  FORM_CONFIG,
  FORM_ORDER,
  type FormConfig,
  type FormKey,
} from "@/components/sections/contact/ContactEnquiryForm";
import { trackPhoneClick } from "@/lib/analytics";

/* ============================================================= */
/* Icons — 20x20 stroke line icons, colour set via currentColor  */
/* ============================================================= */

function IconBase({
  children,
  size = 20,
}: {
  children: ReactNode;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function PinIcon() {
  return (
    <IconBase>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.4" />
    </IconBase>
  );
}

function PhoneIcon() {
  return (
    <IconBase>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </IconBase>
  );
}

function EnvelopeIcon() {
  return (
    <IconBase>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </IconBase>
  );
}

function LinkedInIcon() {
  return (
    <IconBase>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7.5v.01" strokeWidth={2.2} />
      <path d="M12 10v7M12 13c0-1.5 1-2.5 2.5-2.5S17 11.5 17 13v4" />
    </IconBase>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

/* ============================================================= */
/* Layout helpers                                                 */
/* ============================================================= */

const sectionPad = "px-4 sm:px-6";
const containerCls = "mx-auto w-full min-w-0 max-w-6xl";

/* ============================================================= */
/* Hero                                                           */
/* ============================================================= */

const topics = {
  technology: ["Plan a technology project", "ServiceNow, SAP, cloud and AI", "What do you want to build?", "Tell us which systems you use and what needs to change."],
  talent: ["Hire specialists", "Contract, permanent and offshore roles", "Who do you need on your team?", "Include the role, location and the date you need someone to start."],
  marketing: ["Plan a campaign", "Search, paid media and brand strategy", "Who are you trying to reach?", "Tell us what you sell, where your buyers are and what you want them to do."],
  job: ["Explore careers", "Apply for a role with FyerX or our clients", "What’s your next role?", "Share your recent work, preferred location and availability."],
};

function ContactHub({ onSelect }: { onSelect: (key: FormKey) => void }) {
  const [preview, setPreview] = useState<FormKey>("technology");
  return (
    <section className={c.hub}>
      <div>
        <small>Contact FyerX</small>
        <h1>Who would you like to <em>talk to?</em></h1>
        <div className={c.strip} aria-hidden="true">
          {FORM_ORDER.map(key => (
            <div key={key} data-open={key===preview}>
              <Image src={FORM_CONFIG[key].image.src} alt="" fill sizes="(max-width: 750px) 55vw, 360px" />
            </div>
          ))}
        </div>
      </div>
      <div className={c.choices}>
        {FORM_ORDER.map(key => (
          <button key={key} type="button" onMouseEnter={()=>setPreview(key)}
            onFocus={()=>setPreview(key)} onClick={()=>onSelect(key)}>
            <span style={{background:FORM_CONFIG[key].tint,color:FORM_CONFIG[key].onTint}}>
              {FORM_CONFIG[key].icon}
            </span>
            <span>{topics[key][0]}<small>{topics[key][1]}</small></span>
            <ChevronRightIcon />
          </button>
        ))}
      </div>
    </section>
  );
}

function ContactForm({
  config,
  onBack,
}: {
  config: FormConfig;
  onBack: () => void;
}) {
  const [choices, setChoices] = useState<string[]>([]);
  const latest = choices.at(-1);
  return (
    <section
      id="contact-enquiry"
      className={`w-full overflow-x-clip bg-white py-8 sm:py-12 md:py-14 ${sectionPad}`}
    >
      <div
        className={`${containerCls} grid grid-cols-1 overflow-hidden rounded-2xl border border-[#e6e9ef] shadow-[0_12px_40px_rgba(11,46,89,0.06)] sm:rounded-[28px] sm:shadow-[0_20px_60px_rgba(11,46,89,0.08)] lg:grid-cols-2`}
      >
        <div className={c.form}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[#3d4a5c] transition-colors hover:text-[#181b34]"
            >
              <ArrowLeftIcon />
              Back
            </button>

            <span
              className="inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold sm:px-3.5 sm:text-xs"
              style={{ background: config.tint, color: config.onTint }}
            >
              <span className="shrink-0">{config.icon}</span>
              <span className="truncate">{config.formHeader}</span>
            </span>
          </div>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#3d4a5c]">
            {topics[config.key][3]}
          </p>

          <div className="mt-5 border-t border-[#e6e9ef]" />

          <ContactEnquiryForm
            formKey={config.key}
            onChoices={setChoices}
            submitLabel={config.key === "job" ? "Submit application" : "Send enquiry"}
            className="mt-5 flex min-w-0 flex-col gap-4"
          />
        </div>

        <aside className={c.portrait}>
          <Image src={config.image.src} alt="" fill sizes="(min-width:1024px) 560px, 100vw" priority />
          <div>
            <h1>{topics[config.key][2]}</h1>
            <div className={c.summary} key={latest ?? "team"}>
              <span style={{background:config.tint,color:config.onTint}}>{config.icon}</span>
              <div>
                <small>{latest ? (config.key==="job" ? "Team interest" : "Your enquiry") : "FyerX Global"}</small>
                <strong>{latest ?? config.tabLabel}{choices.length>1 && " +"+(choices.length-1)}</strong>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ============================================================= */
/* Hub / form switcher                                            */
/* ============================================================= */

function ContactHubAndForm({ initial }: { initial: FormKey | null }) {
  const active = initial;
  const router = useRouter();

  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => {
      document.getElementById("contact-enquiry")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
    }, 50);
    return () => window.clearTimeout(id);
  }, [active]);

  if (active === null) {
    return (
      <ContactHub
        onSelect={(key) =>
          router.push("/contact?form=" + key, { scroll: false })
        }
      />
    );
  }

  return (
    <ContactForm
      key={active}
      config={FORM_CONFIG[active]}
      onBack={() => router.replace("/contact")}
    />
  );
}

/* ============================================================= */
/* Contact details & map                                          */
/* ============================================================= */

const DETAIL_ITEMS = [
  {
    key: "address",
    icon: <PinIcon />,
    label: "Address",
    value: "HSR Layout, Bengaluru, Karnataka – 560102",
    actionLabel: "Get directions",
    href: "https://maps.app.goo.gl/meBMGbVpLetWKUqy6",
  },
  {
    key: "phone",
    icon: <PhoneIcon />,
    label: "Phone",
    value: "+91 7598306999",
    actionLabel: "Call us",
    href: "tel:+917598306999",
  },
  {
    key: "email",
    icon: <EnvelopeIcon />,
    label: "Email",
    value: "hello@fyerx.com",
    actionLabel: "Email us",
    href: "mailto:hello@fyerx.com",
  },
  {
    key: "linkedin",
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    value: "linkedin.com/company/fyerx",
    actionLabel: "Visit Page",
    href: "https://www.linkedin.com/company/fyerx",
  },
];

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.826155497647!2d77.6515039!3d12.918892399999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae157b4e431207%3A0x3d3f8f103b4f1795!2sFyerX%20Global%20Private%20Limited!5e0!3m2!1sen!2sin!4v1787816413986!5m2!1sen!2sin";

function ContactDetailsMap() {
  return (
    <section
      className={`w-full overflow-x-clip py-12 sm:py-16 md:py-20 ${sectionPad}`}
      style={{
        background:
          "linear-gradient(180deg, #FFE8EE 0%, #FFF7F9 38%, #FFFFFF 68%, #F8F5F7 100%)",
      }}
    >
      <div className={containerCls}>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
          <div className="flex min-h-0 min-w-0 flex-col overflow-hidden rounded-3xl border border-[#F0D4DE] bg-white shadow-[0_12px_40px_rgba(115,0,49,0.06)]">
            <iframe
              title="FyerX Global Private Limited office location"
              src={MAP_EMBED_SRC}
              className="min-h-[280px] w-full flex-1 border-0 sm:min-h-[360px] lg:min-h-[480px]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center text-center lg:text-left">
            <p
              className="text-xs font-semibold uppercase tracking-[0.12em]"
              style={{ color: BRAND.crimson }}
            >
              Get in Touch
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#181b34]">
              Contact Details
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#3d4a5c] sm:text-base lg:mx-0">
              Reach our team directly for staffing, technology, marketing, or
              career enquiries. We respond with clarity on next steps and the
              right contact path.
            </p>

            {/* Mobile — unified premium panel */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-[#F0D4DE] bg-white shadow-[0_16px_48px_rgba(115,0,49,0.08)] sm:hidden">
              {DETAIL_ITEMS.map((item, index) => (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={() => trackPhoneClick(item.href)}
                  className={`flex items-start gap-3.5 px-4 py-4 text-left transition-colors active:bg-[#FFF7F9] ${
                    index > 0 ? "border-t border-[#F7E4EB]" : ""
                  }`}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: "#FFE8EE", color: BRAND.crimson }}
                  >
                    {item.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#8A4A62]">
                      {item.label}
                    </span>
                    <span className="mt-1 block break-words text-sm font-medium leading-snug text-[#181b34]">
                      {item.value}
                    </span>
                    <span
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: BRAND.crimson }}
                    >
                      {item.actionLabel}
                      <ChevronRightIcon />
                    </span>
                  </span>
                </a>
              ))}
            </div>

            {/* Desktop / tablet — 2×2 crimson cards */}
            <div className="mt-8 hidden flex-1 grid-cols-2 gap-4 sm:grid">
              {DETAIL_ITEMS.map((item) => (
                <div
                  key={item.key}
                  className="flex h-full min-h-[180px] min-w-0 flex-col items-start rounded-2xl border border-[#F0D4DE] bg-white p-5 text-left shadow-[0_10px_32px_rgba(115,0,49,0.05)] transition-shadow hover:shadow-[0_14px_40px_rgba(115,0,49,0.1)]"
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: "#FFE8EE", color: BRAND.crimson }}
                  >
                    {item.icon}
                  </span>
                  <p className="mt-3 text-sm font-medium text-[#8A4A62]">
                    {item.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium leading-relaxed text-[#181b34]">
                    {item.value}
                  </p>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    onClick={() => trackPhoneClick(item.href)}
                    className="mt-auto inline-flex min-h-[40px] items-center justify-center rounded-full border border-[rgba(115,0,49,0.28)] px-4 py-2 text-xs font-semibold text-[#730031] transition-colors hover:border-[#730031] hover:bg-[#FFE8EE]"
                  >
                    {item.actionLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================= */
/* Page orchestrator                                              */
/* ============================================================= */

function formKeyFromParam(value: string | null): FormKey | null {
  if (!value) return null;
  // Take the first segment only so malformed hashes like #talent#talent still resolve.
  const key = value.replace(/^#/, "").split("#")[0]?.toLowerCase() ?? "";
  return Object.hasOwn(FORM_CONFIG, key) ? (key as FormKey) : null;
}

function formKeyFromHash(): FormKey | null {
  return formKeyFromParam(window.location.hash);
}

function subscribeHash(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}
export default function ContactPage() {
  const searchParams = useSearchParams();
  const hash = useSyncExternalStore(subscribeHash, formKeyFromHash, () => null);
  const initial = formKeyFromParam(searchParams.get("form")) ?? hash;
  return (
    <div className="overflow-x-clip pb-[env(safe-area-inset-bottom)]">
      <ContactHubAndForm initial={initial} />
      <ContactDetailsMap />
    </div>
  );
}
