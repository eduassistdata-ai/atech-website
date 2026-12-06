"use client";

import { FormEvent, useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  Layers,
  Lock,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ATECH_BRAND, OPTIONAL_FEATURES } from "@/data/atech";

type IntentType =
  | "Edit My Preview Site (Add / Remove / Change)"
  | "Start a New Website Project"
  | "Ask a Question About Pricing, SEO or GEO";

const INTENT_OPTIONS: { value: IntentType; shortLabel: string }[] = [
  {
    value: "Edit My Preview Site (Add / Remove / Change)",
    shortLabel: "Edit Preview (Add/Remove)",
  },
  {
    value: "Start a New Website Project",
    shortLabel: "Build My Website",
  },
  {
    value: "Ask a Question About Pricing, SEO or GEO",
    shortLabel: "Ask a Question",
  },
];

const WEBSITE_STATUS_OPTIONS = [
  "I received a preview site from ATECH",
  "I don't have a website yet (starting from zero)",
  "I have an existing website that needs an upgrade",
];

export function InquiryFormSection({
  selectedPlan,
  selectedIndustry,
  selectedFeatures,
  onToggleFeature,
  onClearSelection,
}: {
  selectedPlan: string;
  selectedIndustry: string;
  selectedFeatures: string[];
  onToggleFeature: (featureName: string) => void;
  onClearSelection: () => void;
}) {
  const [intent, setIntent] = useState<IntentType>(
    "Edit My Preview Site (Add / Remove / Change)"
  );
  const [websiteStatus, setWebsiteStatus] = useState(WEBSITE_STATUS_OPTIONS[0]);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessUrl, setBusinessUrl] = useState("");
  const [country, setCountry] = useState("Australia");
  const [customIndustry, setCustomIndustry] = useState(
    "Bakery / Donut / Pastry Shop"
  );
  const [contactInfo, setContactInfo] = useState("");
  const [customPlanInterest, setCustomPlanInterest] = useState(
    "Growth & GEO Pro + Monthly Care Subscription"
  );
  const [message, setMessage] = useState("");
  const [companyFax, setCompanyFax] = useState(""); // Honeypot

  const activeIntent: IntentType =
    selectedPlan || selectedIndustry
      ? "Start a New Website Project"
      : intent;
  const planInterest = selectedPlan || customPlanInterest;
  const industry = selectedIndustry || customIndustry;

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [formattedSummary, setFormattedSummary] = useState<string>("");
  const [copied, setCopied] = useState(false);

  function buildSummaryText(refId: string) {
    return [
      `Built by ATECH Request [${refId}]`,
      `Request: ${activeIntent}`,
      `Website Status: ${websiteStatus}`,
      `Name: ${name.trim()}`,
      `Business: ${businessName.trim()} (${industry})`,
      businessUrl.trim() ? `Social / Current Site: ${businessUrl.trim()}` : null,
      `Country: ${country}`,
      contactInfo.trim() ? `Reply Contact: ${contactInfo.trim()}` : null,
      `Plan Interest: ${planInterest}`,
      selectedFeatures.length > 0
        ? `Requested Features: ${selectedFeatures.join(", ")}`
        : null,
      `Details / Changes: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (
      !name.trim() ||
      !businessName.trim() ||
      !contactInfo.trim() ||
      !message.trim()
    ) {
      setError(
        "Please enter your name, business name, best contact info, and your request or question."
      );
      return;
    }

    setSubmitting(true);
    try {
      const referralFromUrl =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("client")?.trim() ||
            "Direct"
          : "Direct";

      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: activeIntent,
          websiteStatus,
          name,
          businessName,
          businessUrl,
          country,
          industry,
          contactInfo,
          planInterest,
          selectedFeatures,
          message,
          referralClient: referralFromUrl,
          companyFax,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not submit your request.");
      }

      const refId = data.referenceId || "ATECH";
      const summaryText = buildSummaryText(refId);
      setFormattedSummary(summaryText);
      setSubmittedRef(refId);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try submitting again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact-form"
      className="scroll-mt-20 border-b border-[#0C0D10]/10 bg-[#FAF7F2] py-16 text-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Talk to Our Team Form */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0C0D10]/15 bg-white px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
              <MessageSquare className="h-3.5 w-3.5" />
              Talk to Our Team
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-[#0C0D10] sm:text-4xl">
              Send Your Request, Preview Edits, or Question Directly to Our Team.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0C0D10]/70 sm:text-base">
              Want to add or remove items on your preview site, start your very
              first SME website from scratch, or ask about pricing and custom
              features? Submit below and your query goes straight to our team
              inbox.
            </p>

            {submittedRef ? (
              <div className="mt-7 rounded-3xl border-2 border-emerald-600/35 bg-white p-6 shadow-lg sm:p-8">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                      Delivered to Our Team • Ref {submittedRef}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#0C0D10]">
                      Thanks, {name.trim()}! Your Message Has Been Sent.
                    </h3>
                    <p className="mt-1.5 text-sm text-[#0C0D10]/75">
                      Our builders have received your details and will reply
                      directly to <strong>{contactInfo.trim()}</strong>. Keep
                      your reference summary below for your records.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-[#0C0D10]/10 bg-[#FAF7F2] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-[#0C0D10]/60 uppercase">
                      Your Sent Request Summary
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(formattedSummary)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#0C0D10] shadow-sm hover:bg-[#0C0D10] hover:text-[#E5BC41]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy Summary
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#0C0D10]/85">
                    {formattedSummary}
                  </pre>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleCopy(formattedSummary)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0D10] px-6 py-3 text-xs font-bold text-[#E5BC41] transition hover:bg-[#1E212B]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? "Summary Copied" : "Copy Request Summary"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setMessage("");
                    }}
                    className="cursor-pointer rounded-full border border-[#0C0D10]/20 px-5 py-3 text-xs font-bold text-[#0C0D10]/80 hover:border-[#0C0D10] hover:text-[#0C0D10]"
                  >
                    Send Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-7 rounded-3xl border border-[#0C0D10]/12 bg-white p-6 shadow-[0_20px_50px_rgba(12,13,16,0.06)] sm:p-8"
              >
                {/* Hidden Honeypot for Spam Protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="atech-fax">Company Fax</label>
                  <input
                    id="atech-fax"
                    name="companyFax"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyFax}
                    onChange={(e) => setCompanyFax(e.target.value)}
                  />
                </div>

                {/* Step 1: Intent Selector Chips */}
                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#0C0D10]/70 uppercase">
                    1. How Can Our Team Help You Today?
                  </label>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                    {INTENT_OPTIONS.map((opt) => {
                      const active = activeIntent === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            onClearSelection();
                            setIntent(opt.value);
                          }}
                          className={`cursor-pointer rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                            active
                              ? "border-[#0C0D10] bg-[#0C0D10] text-[#E5BC41]"
                              : "border-[#0C0D10]/15 bg-[#FAF7F2] text-[#0C0D10]/80 hover:border-[#0C0D10]/40"
                          }`}
                        >
                          {opt.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Current Website Status */}
                <div className="mt-5">
                  <label
                    htmlFor="atech-status"
                    className="block text-xs font-bold tracking-wider text-[#0C0D10]/70 uppercase"
                  >
                    2. Where Are You Starting From?
                  </label>
                  <select
                    id="atech-status"
                    value={websiteStatus}
                    onChange={(e) => setWebsiteStatus(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-medium text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                  >
                    {WEBSITE_STATUS_OPTIONS.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </div>

                {/* Business & Contact Details */}
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="atech-name"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Your Name *
                    </label>
                    <input
                      id="atech-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Sarah, Moe, Ali"
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="atech-business"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Business / Bakery Name *
                    </label>
                    <input
                      id="atech-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g., Golden Crust Bakery"
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="atech-country"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Country / Market
                    </label>
                    <select
                      id="atech-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    >
                      <option>Australia</option>
                      <option>United States (USA)</option>
                      <option>United Kingdom (UK)</option>
                      <option>New Zealand</option>
                      <option>Canada</option>
                      <option>Ireland / Europe</option>
                      <option>Other Country</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="atech-industry"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Business Type
                    </label>
                    <select
                      id="atech-industry"
                      value={industry}
                      onChange={(e) => {
                        onClearSelection();
                        setCustomIndustry(e.target.value);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    >
                      <option>Bakery / Donut / Pastry Shop</option>
                      <option>Café / Coffee Shop</option>
                      <option>Pizzeria / Manoush / Takeaway</option>
                      <option>Restaurant / Catering</option>
                      <option>Salon / Clinic / Wellness</option>
                      <option>Trades / Local Retail / Other SME</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="atech-contact"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Best Way to Reach You (Email, Phone or WhatsApp) *
                    </label>
                    <input
                      id="atech-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="owner@yourbakery.com or +61 4..."
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="atech-url"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Current Website or Social Link (Optional)
                    </label>
                    <input
                      id="atech-url"
                      type="text"
                      value={businessUrl}
                      onChange={(e) => setBusinessUrl(e.target.value)}
                      placeholder="e.g., yourshop.com or @yourbakery"
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Selected Package */}
                <div className="mt-4">
                  <label
                    htmlFor="atech-plan"
                    className="block text-xs font-bold text-[#0C0D10]/80"
                  >
                    Package / Plan Interest
                  </label>
                  <input
                    id="atech-plan"
                    type="text"
                    value={planInterest}
                    onChange={(e) => {
                      onClearSelection();
                      setCustomPlanInterest(e.target.value);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                  />
                </div>

                {/* Interactive Features Checklist inside Form */}
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#0C0D10]/70 uppercase">
                      <Layers className="h-3.5 w-3.5 text-[#9A7410]" />
                      3. Features You Want Added (Optional — Tap to Select)
                    </span>
                    {selectedFeatures.length > 0 && (
                      <span className="rounded-full bg-[#0C0D10] px-2.5 py-0.5 text-[10px] font-bold text-[#E5BC41]">
                        {selectedFeatures.length} selected
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {OPTIONAL_FEATURES.map((feat) => {
                      const active = selectedFeatures.includes(feat.name);
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => onToggleFeature(feat.name)}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition ${
                            active
                              ? "border-[#0C0D10] bg-[#0C0D10] text-[#E5BC41]"
                              : "border-[#0C0D10]/15 bg-[#FAF7F2] text-[#0C0D10]/80 hover:border-[#0C0D10]/45"
                          }`}
                        >
                          {active ? (
                            <Check className="h-3 w-3 text-[#E5BC41]" />
                          ) : (
                            <Plus className="h-3 w-3 text-[#0C0D10]/50" />
                          )}
                          {feat.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message / Specific Changes */}
                <div className="mt-5">
                  <label
                    htmlFor="atech-message"
                    className="block text-xs font-bold text-[#0C0D10]/80"
                  >
                    What Would You Like to Add, Edit, Remove, or Ask? *
                  </label>
                  <textarea
                    id="atech-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Example: Please update Friday hours to 8 PM, add our Pistachio Croissant ($6.50), add the Catering Calculator — or build our first bakery website from scratch!"
                    className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                  />
                </div>

                {error && (
                  <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C0D10] px-7 py-3.5 text-xs font-bold text-[#E5BC41] shadow-md transition hover:bg-[#1E212B] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting
                      ? "Sending Securely to Our Team..."
                      : "Send Directly to Our Team"}
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0C0D10]/60">
                    <Lock className="h-3.5 w-3.5 text-emerald-600" />
                    Private &amp; secure · {ATECH_BRAND.contact.responseSla}
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Team Desk Card + 3-Item Zero-Homework Onboarding */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Direct Team Desk Card */}
            <div className="rounded-3xl border border-[#E5BC41]/40 bg-[#0C0D10] p-6 text-[#FAF7F2] shadow-2xl sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E5BC41]/15 px-3 py-1 text-xs font-bold text-[#E5BC41]">
                <Users className="h-3.5 w-3.5" />
                Direct Builder Desk
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold text-[#FAF7F2]">
                Talk Directly to the Team Building Your Website.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/75">
                No call centers, no confusing dashboards, and no chasing
                freelancers. Submit your question, custom feature list, or
                preview edits right here — and our builders will follow up
                directly with you.
              </p>

              <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-[#15171D] p-4 text-xs text-[#FAF7F2]/85">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="font-bold text-[#FAF7F2]">
                      Built by ATECH Client Team
                    </p>
                    <p className="text-[11px] text-[#E5BC41]">
                      Australia • USA • UK • New Zealand • Canada
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Active Daily
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E5BC41]" />
                  <span>
                    <strong>24–48h Turnaround:</strong> Menu additions, price
                    updates, photo swaps &amp; preview edits completed fast.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    <strong>Zero Obligation:</strong> Ask a pricing question or
                    request preview tweaks before committing to anything.
                  </span>
                </div>
              </div>
            </div>

            {/* 3-Item Zero-Homework Onboarding Card */}
            <div className="rounded-3xl border border-[#0C0D10]/12 bg-[#F2ECE2] p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
                <ClipboardCheck className="h-4 w-4" />
                What You Need to Start (Zero Homework)
              </div>
              <h4 className="mt-2 font-serif text-xl font-bold text-[#0C0D10]">
                Send Us 3 Simple Things — We Handle the Rest.
              </h4>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#0C0D10]/80 sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7410]" />
                  <span>
                    <strong>Your Social or Google Maps Link:</strong> We pull
                    your brand vibe, hours &amp; best real photos automatically.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7410]" />
                  <span>
                    <strong>Your Menu or Services:</strong> Even a quick photo
                    of your in-store board or PDF is enough.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7410]" />
                  <span>
                    <strong>Any Features or Edits You Want:</strong> Tick them
                    in the form and we build &amp; launch it fast.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
