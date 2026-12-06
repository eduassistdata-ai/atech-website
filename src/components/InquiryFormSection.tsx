"use client";

import { FormEvent, useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";
import { ATECH_BRAND } from "@/data/atech";
import { InstagramIcon } from "./Icons";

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

export function InquiryFormSection({
  selectedPlan,
  selectedIndustry,
  onClearSelection,
}: {
  selectedPlan: string;
  selectedIndustry: string;
  onClearSelection: () => void;
}) {
  const [intent, setIntent] = useState<IntentType>(
    "Edit My Preview Site (Add / Remove / Change)"
  );
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [country, setCountry] = useState("Australia");
  const [customIndustry, setCustomIndustry] = useState(
    "Bakery / Donut / Pastry Shop"
  );
  const [contactInfo, setContactInfo] = useState("");
  const [customPlanInterest, setCustomPlanInterest] = useState(
    "One-Time Build + Monthly Care Subscription"
  );
  const [message, setMessage] = useState("");

  const activeIntent: IntentType =
    selectedPlan || selectedIndustry
      ? "Start a New Website Project"
      : intent;
  const planInterest = selectedPlan || customPlanInterest;
  const industry = selectedIndustry || customIndustry;

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [formattedDm, setFormattedDm] = useState<string>("");
  const [copied, setCopied] = useState(false);

  function buildDmText(refId: string) {
    return [
      `Hi Ahtesham (ATECH)! [${refId}]`,
      `Request: ${activeIntent}`,
      `Name: ${name.trim()}`,
      `Business: ${businessName.trim()} (${industry})`,
      `Country: ${country}`,
      contactInfo.trim() ? `Contact: ${contactInfo.trim()}` : null,
      `Plan Interest: ${planInterest}`,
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

    if (!name.trim() || !businessName.trim() || !message.trim()) {
      setError(
        "Please enter your name, business name, and what you'd like to ask, add, edit, or build."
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
          name,
          businessName,
          country,
          industry,
          contactInfo,
          planInterest,
          message,
          referralClient: referralFromUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Could not submit form.");
      }

      const refId = data.referenceId || "ATECH";
      const dmText = buildDmText(refId);
      setFormattedDm(dmText);
      setSubmittedRef(refId);
      await handleCopy(dmText);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. You can DM @ahtesham5_ directly on Instagram."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact-form"
      className="scroll-mt-24 border-b border-[#0C0D10]/10 bg-[#FAF7F2] py-16 text-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Smart Inquiry / Edit / Question Form */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0C0D10]/15 bg-white px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
              <MessageSquare className="h-3.5 w-3.5" />
              Talk to Our Team
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-[#0C0D10] sm:text-4xl">
              Submit Your Request, Preview Edits, or Question — Straight to Our
              Team.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0C0D10]/70 sm:text-base">
              Want to add or remove items on your preview site, start a fresh
              bakery/SME build, or ask a question? Submit below — your inquiry is
              logged immediately and auto-formatted for instant Instagram DM to{" "}
              <strong className="text-[#0C0D10]">
                {ATECH_BRAND.contact.instagramHandle}
              </strong>
              .
            </p>

            {submittedRef ? (
              <div className="mt-7 rounded-3xl border-2 border-emerald-600/30 bg-white p-6 shadow-lg sm:p-8">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-emerald-700 uppercase">
                      Request Recorded • Ref {submittedRef}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#0C0D10]">
                      Ready to Send Straight to Ahtesham on Instagram!
                    </h3>
                    <p className="mt-1.5 text-sm text-[#0C0D10]/75">
                      Your message has been logged{" "}
                      {copied
                        ? "and automatically copied to your clipboard"
                        : "and formatted below"}
                      . Tap below to open{" "}
                      <strong>{ATECH_BRAND.contact.instagramHandle}</strong> and
                      paste it in DM for the fastest reply.
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-[#0C0D10]/10 bg-[#FAF7F2] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-[#0C0D10]/60 uppercase">
                      Your Ready-to-Send DM Message
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(formattedDm)}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#0C0D10] shadow-sm hover:bg-[#0C0D10] hover:text-[#E5BC41]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy Text
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#0C0D10]/85">
                    {formattedDm}
                  </pre>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={ATECH_BRAND.contact.instagramDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0C0D10] px-6 py-3 text-xs font-bold text-[#E5BC41] transition hover:bg-[#1E212B]"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    Open Instagram DM ({ATECH_BRAND.contact.instagramHandle})
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={ATECH_BRAND.contact.instagramProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0C0D10]/20 bg-[#FAF7F2] px-5 py-3 text-xs font-bold text-[#0C0D10] hover:border-[#0C0D10]"
                  >
                    Open Profile Link
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setMessage("");
                    }}
                    className="rounded-full px-4 py-3 text-xs font-semibold text-[#0C0D10]/70 hover:text-[#0C0D10]"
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
                {/* Intent Selector Chips */}
                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#0C0D10]/70 uppercase">
                    How Can Our Team Help You Today?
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
                          className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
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
                      <option>United States (USA)</option>
                      <option>United Kingdom (UK)</option>
                      <option>Australia</option>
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
                      Your Instagram Handle, Email or WhatsApp
                    </label>
                    <input
                      id="atech-contact"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="@yourbakery or email@shop.com"
                      className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="atech-plan"
                      className="block text-xs font-bold text-[#0C0D10]/80"
                    >
                      Interested In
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
                </div>

                <div className="mt-4">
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
                    placeholder="Example: On our preview site, please update Friday hours to 8 PM, add our Pistachio Croissant ($6.50), remove the old promo banner, and let us know how fast we can go live!"
                    className="mt-1.5 w-full rounded-xl border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#0C0D10] outline-none transition focus:border-[#0C0D10] focus:bg-white"
                  />
                </div>

                {error && (
                  <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C0D10] px-7 py-3.5 text-xs font-bold text-[#E5BC41] shadow-md transition hover:bg-[#1E212B] disabled:opacity-60"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting
                      ? "Preparing Your Request..."
                      : "Submit & Prepare DM to @ahtesham5_"}
                  </button>
                  <span className="text-[11px] font-medium text-[#0C0D10]/60">
                    {ATECH_BRAND.contact.responseSla}
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Instagram DM Card + 3-Item Onboarding */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Direct Instagram DM Card */}
            <div className="rounded-3xl border border-[#E5BC41]/40 bg-[#0C0D10] p-6 text-[#FAF7F2] shadow-2xl sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E5BC41]/15 px-3 py-1 text-xs font-bold text-[#E5BC41]">
                <InstagramIcon className="h-3.5 w-3.5" />
                Direct Builder Access
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold text-[#FAF7F2]">
                Have a Quick Question? DM Ahtesham Directly on Instagram.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/75">
                Skip the back-and-forth emails. Send your questions, preview
                change requests, or menu photos straight to{" "}
                <strong className="text-[#E5BC41]">
                  {ATECH_BRAND.contact.instagramHandle}
                </strong>{" "}
                and our team will handle everything for you.
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-[#15171D] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#FAF7F2]">
                      Ahtesham · ATECH Lead
                    </p>
                    <p className="text-xs text-[#E5BC41]">
                      instagram.com/ahtesham5_
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Active Daily
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={ATECH_BRAND.contact.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E5BC41] px-5 py-3.5 text-xs font-extrabold text-[#0C0D10] transition hover:bg-[#F4D05C]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Send Query via Instagram (@ahtesham5_)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={ATECH_BRAND.contact.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#15171D] px-5 py-3 text-xs font-bold text-[#FAF7F2] transition hover:border-[#E5BC41] hover:text-[#E5BC41]"
                >
                  Open Direct DM Thread (ig.me/m/ahtesham5_)
                </a>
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
                    <strong>Your Instagram / Google Link:</strong> We pull your
                    brand vibe, hours &amp; best real photos automatically.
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
                    <strong>Any Edits You Want:</strong> Tell us what to add,
                    highlight, or remove — we launch it fast.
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
