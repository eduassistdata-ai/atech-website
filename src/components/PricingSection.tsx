"use client";

import { useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Globe2,
  Layers,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  ATECH_BRAND,
  CURRENCIES,
  CurrencyCode,
  MONTHLY_PLANS,
  MONTHLY_SCOPE_CLARITY,
  MONTHLY_WORK_CADENCE,
  ONE_TIME_PLANS,
  OPTIONAL_FEATURES,
  formatMoney,
} from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";

export function PricingSection({
  selectedFeatures,
  onToggleFeature,
  onSelectPlan,
}: {
  selectedFeatures: string[];
  onToggleFeature: (featureName: string) => void;
  onSelectPlan: (planLabel: string) => void;
}) {
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>("AUD");
  const currency =
    CURRENCIES.find((c) => c.code === currencyCode) ?? CURRENCIES[0];

  function handleChoosePlan(label: string) {
    onSelectPlan(label);
    scrollToSection("contact-form");
  }

  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-b border-[#0C0D10]/10 bg-[#FAF7F2] py-16 text-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Multi-Currency Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0C0D10]/15 bg-white px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Transparent SME Pricing &amp; Features
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#0C0D10] sm:text-4xl lg:text-5xl">
              Simple Two-Part Pricing: One-Time Build + Hands-Free Monthly Care.
            </h2>
            <p className="mt-3 text-base text-[#0C0D10]/70">
              Built for small and medium businesses across Australia, the USA,
              UK &amp; New Zealand. Pick a package, add any custom features you
              want, and our team handles everything end-to-end.
            </p>
          </div>

          {/* Currency Switcher */}
          <div className="flex flex-col items-start gap-1.5 lg:items-end">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0C0D10]/60 uppercase">
              <Globe2 className="h-3.5 w-3.5 text-[#9A7410]" />
              View Prices In Your Currency
            </span>
            <div className="inline-flex rounded-full border border-[#0C0D10]/15 bg-white p-1 shadow-sm">
              {CURRENCIES.map((c) => {
                const active = c.code === currency.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setCurrencyCode(c.code)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-[#0C0D10] text-[#E5BC41]"
                        : "text-[#0C0D10]/70 hover:text-[#0C0D10]"
                    }`}
                  >
                    {c.flag} · {c.code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* PART 1: ONE-TIME BUILD */}
        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-2xl font-bold text-[#0C0D10]">
              Step 1 — One-Time Website Build &amp; Launch
            </h3>
            <span className="text-xs font-semibold text-[#0C0D10]/60">
              Paid once to design, engineer &amp; launch your complete site
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {ONE_TIME_PLANS.map((plan) => {
              const displayPrice = `${formatMoney(plan.usdPrice, currency)}${
                plan.suffix ?? ""
              }`;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-3xl p-6 transition sm:p-7 ${
                    plan.popular
                      ? "border-2 border-[#E5BC41] bg-[#0C0D10] text-[#FAF7F2] shadow-[0_24px_60px_rgba(12,13,16,0.18)]"
                      : "border border-[#0C0D10]/12 bg-white text-[#0C0D10] hover:border-[#0C0D10]/30"
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3.5 right-6 rounded-full bg-[#E5BC41] px-3.5 py-1 text-[11px] font-extrabold tracking-wide text-[#0C0D10] uppercase shadow">
                      {plan.badge}
                    </span>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        plan.popular
                          ? "bg-[#E5BC41]/15 text-[#E5BC41]"
                          : "bg-[#F2ECE2] text-[#9A7410]"
                      }`}
                    >
                      {plan.bestFor}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                        plan.popular ? "text-[#FAF7F2]/75" : "text-[#0C0D10]/60"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {plan.launchTime}
                    </span>
                  </div>

                  <h4 className="mt-3 font-serif text-2xl font-bold">
                    {plan.name}
                  </h4>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                      plan.popular ? "text-[#FAF7F2]/75" : "text-[#0C0D10]/70"
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-5 border-b border-current/10 pb-5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl font-extrabold tracking-tight">
                        {displayPrice}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          plan.popular ? "text-[#E5BC41]" : "text-[#0C0D10]/60"
                        }`}
                      >
                        {currency.code} · one-time
                      </span>
                    </div>
                    <p
                      className={`mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                        plan.popular ? "text-emerald-300" : "text-emerald-700"
                      }`}
                    >
                      <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                      {plan.roiNote}
                    </p>
                  </div>

                  <ul className="mt-5 flex-1 space-y-3 text-xs leading-relaxed sm:text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.popular ? "text-[#E5BC41]" : "text-emerald-600"
                          }`}
                        />
                        <span
                          className={
                            plan.popular
                              ? "text-[#FAF7F2]/90"
                              : "text-[#0C0D10]/80"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() =>
                      handleChoosePlan(
                        `${plan.name} (${displayPrice} ${currency.code} One-Time)`
                      )
                    }
                    className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition ${
                      plan.popular
                        ? "bg-[#E5BC41] text-[#0C0D10] hover:bg-[#F4D05C]"
                        : "bg-[#0C0D10] text-[#FAF7F2] hover:bg-[#1E212B]"
                    }`}
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* PART 2: FEATURES & POWER ADD-ONS WE CAN ADD TO YOUR WEBSITE */}
        <div className="mt-16 rounded-3xl border border-[#0C0D10]/12 bg-[#0C0D10] p-6 text-[#FAF7F2] shadow-2xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5BC41]/30 bg-[#171920] px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
                <Layers className="h-3.5 w-3.5" />
                Features We Can Add to Your Website
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#FAF7F2] sm:text-3xl">
                Customize Your Build With High-Converting SME Features.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/70 sm:text-sm">
                Tap any feature below to attach it directly to your inquiry —
                whether you&apos;re upgrading a preview site or building from
                scratch.
              </p>
            </div>
            {selectedFeatures.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToSection("contact-form")}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-[#E5BC41] px-5 py-2.5 text-xs font-extrabold text-[#0C0D10] shadow transition hover:bg-[#F4D05C] lg:self-auto"
              >
                Send {selectedFeatures.length} Selected Feature
                {selectedFeatures.length > 1 ? "s" : ""} to Team
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OPTIONAL_FEATURES.map((feat) => {
              const isSelected = selectedFeatures.includes(feat.name);
              const priceLabel =
                feat.usdAddon === null
                  ? "Included"
                  : `+${formatMoney(feat.usdAddon, currency)} ${currency.code}`;

              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => onToggleFeature(feat.name)}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-[#E5BC41] bg-[#1E1B12] shadow-[0_0_24px_rgba(229,188,65,0.16)]"
                      : "border-white/10 bg-[#15171D] hover:border-[#E5BC41]/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold tracking-wider text-[#E5BC41] uppercase">
                        {feat.category}
                      </span>
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition ${
                          isSelected
                            ? "bg-[#E5BC41] text-[#0C0D10]"
                            : "border border-white/20 text-[#FAF7F2]/70"
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-serif text-base font-bold text-[#FAF7F2]">
                      {feat.name}
                    </h4>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#FAF7F2]/70">
                      {feat.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                    <span className="font-extrabold text-[#FAF7F2]">
                      {priceLabel}
                    </span>
                    <span className="font-semibold text-emerald-300">
                      {feat.tierNote}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* PART 3: MONTHLY WORK & CARE SUBSCRIPTION */}
        <div className="mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="flex items-center gap-2 font-serif text-2xl font-bold text-[#0C0D10] sm:text-3xl">
                <RefreshCw className="h-5 w-5 text-[#9A7410]" />
                Step 2 — Ongoing Monthly Work &amp; Care Subscription
              </h3>
              <p className="mt-1.5 max-w-2xl text-xs text-[#0C0D10]/70 sm:text-sm">
                Most SME websites break or go stale within 6 months. With our
                monthly care plan, you get a dedicated digital team handling
                updates, hosting, speed, and Google/AI visibility every single
                month.
              </p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-bold text-emerald-800">
              Cancel or pause anytime · Zero lock-in
            </span>
          </div>

          {/* 4-Pillar "What Our Monthly Work Covers Every Month" Grid */}
          <div className="mb-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MONTHLY_WORK_CADENCE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#0C0D10]/10 bg-white p-5 shadow-sm"
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wider text-[#9A7410] uppercase">
                  <CalendarCheck className="h-3.5 w-3.5" />
                  {item.tag}
                </span>
                <h4 className="mt-2 font-serif text-lg font-bold text-[#0C0D10]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#0C0D10]/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {MONTHLY_PLANS.map((plan) => {
              const displayMonthly = formatMoney(plan.usdMonthly, currency);
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                    plan.recommended
                      ? "border-2 border-[#0C0D10] bg-[#F2ECE2]"
                      : "border border-[#0C0D10]/12 bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-2xl font-bold text-[#0C0D10]">
                            {plan.name}
                          </h4>
                          {plan.badge && (
                            <span className="rounded-full bg-[#0C0D10] px-2.5 py-0.5 text-[10px] font-bold text-[#E5BC41] uppercase">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#0C0D10]/75 sm:text-sm">
                          {plan.subtitle}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-serif text-3xl font-extrabold text-[#0C0D10]">
                          {displayMonthly}
                        </div>
                        <div className="text-[11px] font-semibold text-[#0C0D10]/60">
                          {currency.code} / month
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-[#0C0D10]/10 pt-5 text-xs text-[#0C0D10]/85 sm:text-sm">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleChoosePlan(
                          `Build + ${plan.name} (${displayMonthly}/mo ${currency.code})`
                        )
                      }
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#0C0D10] bg-white px-5 py-2.5 text-xs font-bold text-[#0C0D10] transition hover:bg-[#0C0D10] hover:text-[#E5BC41]"
                    >
                      Pair With {plan.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clear Monthly Edit Scope & Ownership Box */}
        <div className="mt-8 grid gap-6 rounded-3xl border border-[#0C0D10]/12 bg-white p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
              Zero Ambiguity · What Counts as a Monthly Edit?
            </p>
            <h4 className="mt-1.5 font-serif text-xl font-bold text-[#0C0D10]">
              Included Unlimited Every Month
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#0C0D10]/80 sm:text-sm">
              {MONTHLY_SCOPE_CLARITY.included.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between border-t border-[#0C0D10]/10 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-emerald-700 uppercase">
                Our Promise to Local SMEs
              </p>
              <h4 className="mt-1.5 font-serif text-xl font-bold text-[#0C0D10]">
                100% Ownership &amp; Transparent Billing
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs text-[#0C0D10]/80 sm:text-sm">
                {MONTHLY_SCOPE_CLARITY.guarantees.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7410]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-2xl bg-[#FAF7F2] p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#0C0D10]/70 uppercase">
                <CreditCard className="h-3.5 w-3.5 text-[#9A7410]" />
                Accepted International Payment Methods
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ATECH_BRAND.paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="rounded-full border border-[#0C0D10]/10 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0C0D10]/85"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
