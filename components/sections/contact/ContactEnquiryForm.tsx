"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { CountryCode } from "libphonenumber-js";
import { DEFAULT_PHONE_COUNTRY, PhoneInput } from "@/components/ui/PhoneInput";
import { validateEmail, validatePhone, validateWorkEmail } from "@/lib/form-validation";
import { readFormString } from "@/lib/submit-lead";
import { useSubmitLead } from "@/lib/use-submit-lead";
import { trackEvent } from "@/lib/analytics";
import type { UsOfferKey } from "@/data/us-offers";

export const BRAND = {
  crimson: "#730031",
  blue: "#2A35A1",
  green: "#003335",
  yellow: "#FFC900",
} as const;

function IconBase({ children, size = 20 }: { children: ReactNode; size?: number }) {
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

export function MegaphoneIcon() {
  return (
    <IconBase>
      <path d="M3 10v4h2l1 5h2l-1-5h1l10 4V6L8 10H3z" />
      <line x1="18" y1="9" x2="18" y2="15" />
    </IconBase>
  );
}

export function BriefcaseIcon() {
  return (
    <IconBase>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <line x1="3" y1="13" x2="21" y2="13" />
    </IconBase>
  );
}

export function LaptopCodeIcon() {
  return (
    <IconBase>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M2 20h20" />
      <path d="M9.5 8.5 7.5 10.5 9.5 12.5" />
      <path d="M14.5 8.5 16.5 10.5 14.5 12.5" />
    </IconBase>
  );
}

export function BadgeCheckIcon() {
  return (
    <IconBase>
      <rect x="4" y="4" width="14" height="17" rx="2.5" />
      <circle cx="11" cy="10" r="2.4" />
      <path d="M7 18c.5-2.2 2-3.4 4-3.4s3.5 1.2 4 3.4" />
      <circle cx="18.5" cy="17" r="3" fill="white" />
      <path d="M17.1 17l1 1 1.7-1.9" />
    </IconBase>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export type FormKey = "marketing" | "talent" | "technology" | "job";

export type FormConfig = {
  key: FormKey;
  icon: ReactNode;
  tabLabel: string;
  hubCardTitle: string;
  badgeLabel: string;
  formHeader: string;
  formSubheading: string;
  tint: string;
  accent: string;
  onTint: string;
  onTintMuted: string;
  image: { src: string; alt: string };
  hubDescription: string;
  helpLabel?: string;
  helpOptions?: string[];
  teamOptions?: string[];
  budgetOptions?: string[];
  variant: "standard" | "job";
  submitLabel: string;
};

export const FORM_CONFIG: Record<FormKey, FormConfig> = {
  marketing: {
    key: "marketing",
    icon: <MegaphoneIcon />,
    tabLabel: "Marketing",
    hubCardTitle: "Marketing Enquiry",
    badgeLabel: "Marketing Enquiry",
    formHeader: "Contact Marketing",
    formSubheading:
      "Let's explore how we can build your pipeline through campaigns, SEO, content, or brand strategy.",
    tint: BRAND.yellow,
    accent: BRAND.yellow,
    onTint: "#111111",
    onTintMuted: "rgba(17, 17, 17, 0.78)",
    image: {
      src: "/contact/contact-marketing.webp",
      alt: "FyerX marketing team presenting campaign strategy",
    },
    hubDescription:
      "Explore campaigns, demand generation, SEO, branding, or content support for your business.",
    helpLabel: "What are you looking for help with?",
    helpOptions: [
      "Marketing Strategy & Consulting",
      "Demand & Lead Generation",
      "Search & AI Visibility",
      "AI Marketing & Automation",
      "Performance Marketing",
      "Brand & Digital Experience",
      "Other",
    ],
    budgetOptions: [
      "₹1,00,000 - ₹1,99,999",
      "₹2,00,000 - ₹4,99,999",
      "₹5,00,000 - ₹9,99,999",
      "Above ₹10,00,000",
    ],
    variant: "standard",
    submitLabel: "Submit",
  },
  talent: {
    key: "talent",
    icon: <BriefcaseIcon />,
    tabLabel: "Talent",
    hubCardTitle: "Staffing Enquiry",
    badgeLabel: "Staffing Enquiry",
    formHeader: "Contact Talent",
    formSubheading:
      "Let's explore how we can build your hiring pipeline through staffing, RPO, or executive search.",
    tint: BRAND.green,
    accent: BRAND.green,
    onTint: "#FFFFFF",
    onTintMuted: "rgba(255, 255, 255, 0.88)",
    image: {
      src: "/contact/contact-talent.webp",
      alt: "FyerX recruiter in conversation with a candidate",
    },
    hubDescription:
      "Explore contract staffing, permanent hiring, executive search, or recruitment support for your team.",
    helpLabel: "What are you looking for help with?",
    helpOptions: [
      "Contract Staffing",
      "Permanent Hiring",
      "Executive Search",
      "RPO",
      "IT & Tech Talent",
      "HR Advisory",
      "Other",
    ],
    variant: "standard",
    submitLabel: "Submit",
  },
  technology: {
    key: "technology",
    icon: <LaptopCodeIcon />,
    tabLabel: "Technology",
    hubCardTitle: "Technology Enquiry",
    badgeLabel: "Technology Enquiry",
    formHeader: "Contact Technology",
    formSubheading:
      "Let's explore how we can build or support the websites and tools your business runs on.",
    tint: BRAND.blue,
    accent: BRAND.blue,
    onTint: "#FFFFFF",
    onTintMuted: "rgba(255, 255, 255, 0.88)",
    image: {
      src: "/contact/contact-technology.webp",
      alt: "FyerX developer working at a dual-monitor setup",
    },
    hubDescription:
      "Explore website development, app development, or ongoing technical support for your business.",
    helpLabel: "What are you looking for help with?",
    helpOptions: [
      "ServiceNow Implementation & Support",
      "Enterprise Platforms",
      "Data & AI / Analytics",
      "Cloud & DevOps",
      "Quality Engineering & Testing",
      "Ongoing Maintenance & Support",
      "Cybersecurity",
      "Other",
    ],
    variant: "standard",
    submitLabel: "Submit",
  },
  job: {
    key: "job",
    icon: <BadgeCheckIcon />,
    tabLabel: "Careers",
    hubCardTitle: "I'm Looking for a Job",
    badgeLabel: "Career Enquiry",
    formHeader: "Apply to FyerX",
    formSubheading:
      "Let's explore roles at FyerX or through our hiring network, based on your experience and interests.",
    tint: BRAND.crimson,
    accent: BRAND.crimson,
    onTint: "#FFFFFF",
    onTintMuted: "rgba(255, 255, 255, 0.88)",
    image: {
      src: "/contact/contact-career.webp",
      alt: "Professional exploring career opportunities with FyerX",
    },
    hubDescription:
      "Explore open roles at FyerX or through our hiring network for client businesses.",
    helpLabel: "Which team are you interested in?",
    teamOptions: ["Marketing", "Talent", "Technology", "Design", "Sales", "Other"],
    variant: "job",
    submitLabel: "Submit Application",
  },
};

export const FORM_ORDER: FormKey[] = ["technology", "talent", "marketing", "job"];

export const THANK_YOU_BY_FORM: Record<FormKey, string> = {
  marketing: "/contact/thankyou-marketing",
  talent: "/contact/thankyou-talent",
  technology: "/contact/thankyou-technology",
  job: "/contact/thankyou-career",
};

const EXPECTED_START_OPTIONS = [
  "Immediately",
  "Within 1–3 Months",
  "Within 3–6 Months",
  "Exploring for Later",
] as const;

const inputBase =
  "w-full h-10 rounded-[8px] border border-[#c3c6d4] bg-white px-3.5 text-[13px] text-[#333333] placeholder-[#676879] outline-none transition-colors duration-150 focus:border-[#6161ff]";

const selectBase =
  "w-full h-10 rounded-[8px] border border-[#c3c6d4] bg-white px-3.5 pr-9 text-[13px] text-[#676879] outline-none appearance-none cursor-pointer transition-colors duration-150 focus:border-[#6161ff]";

const textareaBase =
  "h-[88px] w-full resize-none rounded-[8px] border border-[#c3c6d4] bg-white px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#333333] placeholder-[#676879] outline-none transition-colors duration-150 focus:border-[#6161ff]";

function FormCaret() {
  return (
    <svg
      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#676879]"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RequiredMark() {
  return (
    <span className="ml-0.5 font-semibold" style={{ color: BRAND.crimson }} aria-hidden="true">
      *
    </span>
  );
}

function inputClassName(hasError?: boolean) {
  return `${inputBase}${hasError ? " border-[#730031]" : ""}`;
}

function CompactExpectedStartSelect({ error }: { error?: boolean }) {
  return (
    <div className="relative">
      <select name="expectedStart" required defaultValue="" className={`${selectBase}${error ? " border-[#730031]" : ""}`}>
        <option value="" disabled>
          Expected Start*
        </option>
        {EXPECTED_START_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <FormCaret />
    </div>
  );
}

/** Pair options 2-up. Only a leftover last item spans the full row. */
function helpOptionSpansFull(options: string[], index: number) {
  return options.length % 2 === 1 && index === options.length - 1;
}

function CompactHelpMultiselect({
  config,
  options,
  label,
  selected,
  onToggle,
  error,
}: {
  config: FormConfig;
  options: string[];
  label: string;
  selected: string[];
  onToggle: (opt: string) => void;
  error: boolean;
}) {
  return (
    <div>
      <p className="mb-2 text-[13px] font-semibold text-[#181b34]">
        {label}
        <RequiredMark />
      </p>
      <div className="grid grid-cols-2 gap-2">
        {options.map((opt, index) => {
          const isSelected = selected.includes(opt);
          const fullWidth = helpOptionSpansFull(options, index);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onToggle(opt)}
              aria-pressed={isSelected}
              className={`flex min-h-[40px] w-full min-w-0 cursor-pointer items-center rounded-full border px-3 py-2 font-medium transition-colors sm:min-h-[42px] sm:px-3.5 ${
                fullWidth
                  ? "col-span-2 justify-center text-center text-[11px] leading-snug sm:text-[12px]"
                  : "justify-center text-center text-[11px] leading-snug sm:text-[12px]"
              }`}
              style={
                isSelected
                  ? {
                      background: config.accent,
                      borderColor: config.accent,
                      color: config.onTint === "#111111" ? "#111111" : "#fff",
                    }
                  : { background: "#f7f9fc", borderColor: "#e6e9ef", color: "#3d4a5c" }
              }
            >
              <span className="min-w-0 text-balance break-words">
                {opt}
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <p className="mt-1.5 text-xs" style={{ color: BRAND.crimson }}>
          Please select at least one option.
        </p>
      )}
    </div>
  );
}

const usHelp: Record<UsOfferKey, string[]> = {
  "offshore-it-staffing": ["ServiceNow", "Salesforce", "SAP", "Cloud and DevOps", "Data engineering", "Other IT roles"],
  "offshore-it-staffing/servicenow": ["ITSM", "ITOM", "CSM", "HRSD", "Integrations and platform development", "Other ServiceNow roles"],
  "b2b-marketing-for-it-services": ["Demand generation pilot", "Offer and landing page", "Acquisition and CRM reporting"],
};

type ContactEnquiryFormProps = {
  usOffer?: UsOfferKey;
  formKey: FormKey;
  className?: string;
  title?: string;
  nameGridClassName?: string;
  initialMessage?: string;
  initialChoice?: string;
  serviceBrief?: string;
  submitLabel?: string;
  onChoices?: (choices: string[]) => void;
};

export function ContactEnquiryForm({
  formKey,
  className = "flex min-w-0 flex-col gap-4",
  title,
  nameGridClassName = "grid grid-cols-2 gap-3",
  submitLabel,
  initialMessage,
  initialChoice,
  serviceBrief,
  onChoices,
  usOffer,
}: ContactEnquiryFormProps) {
  const router = useRouter();
  const submitLead = useSubmitLead();
  const baseConfig = FORM_CONFIG[formKey];
  const config = usOffer ? {
    ...baseConfig,
    helpOptions: usHelp[usOffer],
    budgetOptions: formKey === "marketing" ? ["Budget approved", "Budget under review", "Still scoping"] : undefined,
  } : baseConfig;
  const defaultCountry = usOffer ? "US" : DEFAULT_PHONE_COUNTRY;
  const attribution = usOffer ? { market: "us", offer: usOffer } : {};
  const [selected, setSelected] = useState<string[]>(initialChoice ? [initialChoice] : []);
  const [helpError, setHelpError] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(defaultCountry);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [expectedStartError, setExpectedStartError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formStarted = useRef(false);

  useEffect(() => {
    setSelected(initialChoice ? [initialChoice] : []);
    setHelpError(false);
    setEmail("");
    setPhone("");
    setPhoneCountry(defaultCountry);
    setEmailError(null);
    setPhoneError(null);
    setExpectedStartError(false);
    setSubmitting(false);
    setSubmitError(null);
    formStarted.current = false;
  }, [formKey, defaultCountry, usOffer, initialChoice]);

  const toggleOption = (opt: string) => {
    const next = selected.includes(opt) ? selected.filter(o => o !== opt) : [...selected, opt];
    setSelected(next);
    onChoices?.(next);
    if (next.length > 0) setHelpError(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const expectedStart = (form.elements.namedItem("expectedStart") as HTMLSelectElement).value;
    const choiceOptions = config.teamOptions ?? config.helpOptions;
    const nextEmailError = formKey === "job" ? validateEmail(email) : validateWorkEmail(email);
    const nextPhoneError = validatePhone(phone, phoneCountry);
    const nextExpectedStartError = !expectedStart;

    if (choiceOptions && selected.length === 0) {
      setHelpError(true);
    } else {
      setHelpError(false);
    }

    setEmailError(nextEmailError);
    setPhoneError(nextPhoneError);
    setExpectedStartError(nextExpectedStartError);
    setSubmitError(null);

    if (
      (choiceOptions && selected.length === 0) ||
      nextEmailError ||
      nextPhoneError ||
      nextExpectedStartError
    ) {
      return;
    }

    setSubmitting(true);
    const message = [serviceBrief, readFormString(form, "message")].filter(Boolean).join("\n\n");
    const result = await submitLead(
      {
        formType: formKey,
        firstName: readFormString(form, "firstName"),
        lastName: readFormString(form, "lastName"),
        email,
        phoneCountry,
        phone,
        jobTitle: readFormString(form, "jobTitle") || null,
        companyName: readFormString(form, "companyName") || null,
        yearsOfExperience: readFormString(form, "experience") || null,
        linkedinUrl: readFormString(form, "linkedin") || null,
        resumeUrl: readFormString(form, "resumeUrl") || null,
        monthlyBudget: readFormString(form, "monthlyBudget") || null,
        helpWith: selected,
        expectedStart,
        message: usOffer ? ["US website enquiry: " + usOffer, message].filter(Boolean).join("\n\n") : message || null,
        privacyAccepted: true,
      },
      formKey
    );
    setSubmitting(false);

    if (!result.ok) {
      if (result.field === "email") {
        setEmailError(result.error);
        return;
      }
      setSubmitError(result.error);
      return;
    }

    trackEvent("generate_lead", { form_type: formKey, ...attribution });
    router.push(`${THANK_YOU_BY_FORM[formKey]}?leadId=${result.id}`);
  };

  return (
    <>
      {title && (
        <h3 className="text-center text-[16px] font-semibold text-[#181b34]">{title}</h3>
      )}

      <form
        key={formKey}
        className={className}
        onSubmit={handleSubmit}
        onFocusCapture={() => {
          if (formStarted.current) return;
          formStarted.current = true;
          trackEvent("form_start", { form_type: formKey, ...attribution });
        }}
      >
        <div className={nameGridClassName}>
          <input type="text" name="firstName" placeholder="Your First Name*" required className={inputBase} />
          <input type="text" name="lastName" placeholder="Your Last Name*" required className={inputBase} />
        </div>

        {config.variant === "job" ? (
          <div className={nameGridClassName}>
            <input type="text" name="jobTitle" placeholder="Your Current Job Title*" required className={inputBase} />
            <input type="text" name="experience" placeholder="Years of Experience*" required className={inputBase} />
          </div>
        ) : (
          <div className={nameGridClassName}>
            <input type="text" name="jobTitle" placeholder="Your Job Title" className={inputBase} />
            <input type="text" name="companyName" placeholder="Your Company*" required className={inputBase} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              placeholder="Your Email*"
              required
              inputMode="email"
              autoComplete="email"
              aria-invalid={emailError ? true : undefined}
              className={inputClassName(!!emailError)}
            />
            {emailError && (
              <p className="mt-1.5 text-xs text-[#730031]" role="alert">
                {emailError}
              </p>
            )}
          </div>
          <PhoneInput
            country={phoneCountry}
            onCountryChange={(next) => {
              setPhoneCountry(next);
              if (phoneError) setPhoneError(null);
            }}
            value={phone}
            onChange={(next) => {
              setPhone(next);
              if (phoneError) setPhoneError(null);
            }}
            error={phoneError}
          />
        </div>

        {config.variant === "job" && (
          <input
            type="url"
            name="linkedin"
            placeholder="https://linkedin.com/in/your-profile"
            required
            className={inputBase}
          />
        )}

        {initialMessage!==undefined && <h2>{config.variant==="job"?"Role preferences":"How can we help?"}</h2>}
        {config.budgetOptions && (
          <div className="relative">
            <select name="monthlyBudget" required defaultValue="" className={selectBase}>
              <option value="" disabled>
                {usOffer ? "Monthly budget status*" : "Monthly Marketing Budget*"}
              </option>
              {config.budgetOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <FormCaret />
          </div>
        )}

        {(config.helpOptions ?? config.teamOptions) && (
          <CompactHelpMultiselect
            config={config}
            options={config.helpOptions ?? config.teamOptions ?? []}
            label={config.helpLabel ?? "What are you looking for help with?"}
            selected={selected}
            onToggle={toggleOption}
            error={helpError}
          />
        )}

        {config.variant === "job" && (
          <div>
            <p className="mb-2 text-[13px] font-semibold text-[#181b34]">
              Upload your resume link
              <RequiredMark />
            </p>
            <input
              type="url"
              name="resumeUrl"
              placeholder="https://drive.google.com/file/d/your-resume-link/view"
              required
              className={inputBase}
            />
          </div>
        )}

        <CompactExpectedStartSelect error={expectedStartError} />
        {expectedStartError && (
          <p className="text-xs text-[#730031]" role="alert">
            Please select when you would like to get started.
          </p>
        )}

        <textarea defaultValue={initialMessage} name="message" placeholder="Type your message..." className={textareaBase} />

        {submitError && (
          <p className="text-center text-xs text-[#730031]" role="alert">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mx-auto mt-3 inline-flex h-10 min-w-[7rem] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-70"
          style={{
            background: config.accent,
            color: config.onTint === "#111111" ? "#111111" : "#ffffff",
          }}
        >
          {submitting ? "Submitting..." : (submitLabel ?? config.submitLabel)}
          {!submitting && <ArrowRightIcon />}
        </button>

        <p className="enquiry-consent">
          By submitting this form, you accept FyerX&rsquo;s{" "}
          <a href="/privacy-policy" className="underline">
            Privacy Policy
          </a>{" "}
          {config.variant === "job"
            ? "and consent to be contacted regarding your application."
            : "and consent to be contacted regarding your enquiry."}
        </p>
      </form>
    </>
  );
}
