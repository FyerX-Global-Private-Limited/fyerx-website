"use client";

import React, { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { CountryCode } from "libphonenumber-js";
import { PrimaryCtaButton } from "@/components/ui/PrimaryCta";
import { DEFAULT_PHONE_COUNTRY, PhoneInput } from "@/components/ui/PhoneInput";
import { validatePhone, validateWorkEmail } from "@/lib/form-validation";
import { readFormString } from "@/lib/submit-lead";
import { useSubmitLead } from "@/lib/use-submit-lead";
import { CodeXml, UsersRound, CalendarClock } from "lucide-react";
import { ContactFormAvatars } from "@/components/ui/ContactFormAvatars";
import { trackEvent } from "@/lib/analytics";

const inputBase =
  "w-full h-10 rounded-[8px] border border-[#c3c6d4] bg-white px-3.5 text-[13px] text-[#333333] placeholder-[#676879] outline-none transition-colors duration-150 focus:border-[#6161ff]";

function inputClassName(hasError?: boolean) {
  return `${inputBase}${hasError ? " border-[#730031]" : ""}`;
}

const selectBase =
  "w-full h-10 rounded-[8px] border border-[#c3c6d4] bg-white px-3.5 pr-9 text-[13px] text-[#676879] outline-none appearance-none cursor-pointer transition-colors duration-150 focus:border-[#6161ff]";

function Caret({ className }: { className?: string }) {
  return (
    <svg
      className={
        className ??
        "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#676879]"
      }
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

export default function TestimonialsCTA() {
  const router = useRouter();
  const submitLead = useSubmitLead();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(DEFAULT_PHONE_COUNTRY);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formStarted = useRef(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const form = e.currentTarget;
    const nextEmailError = validateWorkEmail(email);
    const nextPhoneError = validatePhone(phone, phoneCountry);
    setEmailError(nextEmailError);
    setPhoneError(nextPhoneError);
    setSubmitError(null);
    if (nextEmailError || nextPhoneError) return;

    setSubmitting(true);
    const result = await submitLead(
      {
        formType: "contact",
        firstName: readFormString(form, "firstName"),
        lastName: readFormString(form, "lastName"),
        email,
        phoneCountry,
        phone,
        jobTitle: readFormString(form, "jobTitle") || null,
        companyName: readFormString(form, "companyName") || null,
        companySize: readFormString(form, "companySize") || null,
        helpWith: readFormString(form, "helpWith") ? [readFormString(form, "helpWith")] : [],
        priority: readFormString(form, "priority") || null,
        message: readFormString(form, "message") || null,
        privacyAccepted: true,
      },
      "contact"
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

    trackEvent("generate_lead", { form_type: "home" });
    router.push(`/contact/thankyou-home?leadId=${result.id}`);
  };

  return (
    <section
      id="contact"
      className="home-section home-section--contact bg-white max-sm:relative max-sm:left-1/2 max-sm:w-screen max-sm:max-w-[100vw] max-sm:-translate-x-1/2"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="section-shell section-shell--wide max-sm:max-w-none max-sm:px-3">
        <div className="enquiry-surface section-inset rounded-2xl border border-[#E6E9EF] bg-[#f6f5f3] sm:rounded-[24px]">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 sm:gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-[var(--section-content-gap)]">
          <div className="flex min-w-0 flex-1 flex-col">
            <h2 className="section-heading max-w-none lg:max-w-[470px]">
              Let’s talk about <em>your project.</em>
            </h2>

            <p className="section-subheading max-w-none lg:max-w-[400px]">
              Share your goals and timeline. We’ll connect you with the right engineering or staffing lead.
            </p>

            <ul className="mt-8 grid gap-5 text-[15px] text-[#242424]">
              <li className="flex items-center gap-3"><CodeXml className="size-10 rounded-xl bg-[#d9caff] p-2" /> Scope an AI project or integration</li>
              <li className="flex items-center gap-3"><UsersRound className="size-10 rounded-xl bg-[#ffcaad] p-2" /> Find a specialist for your team</li>
              <li className="flex items-center gap-3"><CalendarClock className="size-10 rounded-xl bg-[#bfeadf] p-2" /> Plan an offshore delivery team</li>
            </ul>
            <div className="mt-8 border-t border-current/20 pt-5 text-sm leading-relaxed">
              <b>After your enquiry</b><br />We’ll connect you with a delivery lead or recruiter to review your requirements and agree on next steps.
            </div>
          </div>

          <div className="relative mt-8 w-full sm:mt-10 lg:mt-0 lg:w-[462px] lg:shrink-0">
            <ContactFormAvatars />

            <div className="enquiry-panel w-full rounded-[16px] bg-white px-4 py-6 shadow-[0px_6px_20px_rgba(29,37,45,0.05)] sm:px-9 sm:py-7">
              <h3 className="text-center text-[16px] font-semibold text-[#181b34]">
                Start a conversation
              </h3>

              <form
                className="mt-4 flex flex-col gap-3"
                onSubmit={handleSubmit}
                onFocusCapture={() => {
                  if (formStarted.current) return;
                  formStarted.current = true;
                  trackEvent("form_start", { form_type: "home" });
                }}
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input type="text" name="firstName" placeholder="First name*" required className={inputBase} />
                  <input type="text" name="lastName" placeholder="Last name*" required className={inputBase} />
                </div>

                <div>
                  <input
                    type="email"
                    name="workEmail"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="Work email*"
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
                <input type="text" name="jobTitle" placeholder="Job title" className={inputBase} />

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
                  placeholder="Phone number*"
                />

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input type="text" name="companyName" placeholder="Company name*" required className={inputBase} />
                  <div className="relative">
                    <select name="companySize" defaultValue="" className={selectBase}>
                      <option value="" disabled>Company size</option>
                      <option value="1-19">1-19</option>
                      <option value="20-49">20-49</option>
                      <option value="50-99">50-99</option>
                      <option value="100-250">100-250</option>
                      <option value="251-1500">251-1500</option>
                      <option value="1500+">1500+</option>
                    </select>
                    <Caret />
                  </div>
                </div>

                <div className="relative">
                  <select name="helpWith" required defaultValue="" className={selectBase}>
                    <option value="" disabled>What can we help with?*</option>
                    <option value="talent-staffing">Talent &amp; Staffing</option>
                    <option value="technology">AI and IT services</option>
                    <option value="general">General Business Enquiry</option>
                    <option value="other">Other</option>
                  </select>
                  <Caret />
                </div>

                <div className="relative">
                  <select name="priority" required defaultValue="" className={selectBase}>
                    <option value="" disabled>What is your priority?*</option>
                    <option value="hire-talent">Hire talent</option>
                    <option value="modernise-technology">Modernise technology</option>
                    <option value="digital-product">Build a digital product</option>
                    <option value="partnership">Explore a partnership</option>
                    <option value="other">Other</option>
                  </select>
                  <Caret />
                </div>

                <textarea
                  name="message"
                  placeholder="Tell us more about your goals, timeline, or anything else that would help us prepare for the conversation."
                  className="h-[88px] w-full resize-none rounded-[8px] border border-[#c3c6d4] bg-white px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#333333] placeholder-[#676879] outline-none transition-colors duration-150 focus:border-[#6161ff]"
                />

                {submitError && (
                  <p className="text-center text-xs text-[#730031]" role="alert">
                    {submitError}
                  </p>
                )}

                <PrimaryCtaButton color="#151515"
                  type="submit"
                  icon={null}
                  disabled={submitting}
                  className="mx-auto mt-3 h-10 justify-center px-6 text-[14px] font-medium disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Submitting..." : <>Send Enquiry &rarr;</>}
                </PrimaryCtaButton>

                <p className="enquiry-consent">
                  By submitting this form, you accept FyerX&rsquo;s{" "}
                  <a href="/privacy-policy" className="underline">Privacy Policy</a>{" "}
                  and consent to be contacted regarding your enquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
