"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Calculator,
  CheckCircle2,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";
import {
  BEFORE_AFTER,
  GOOGLE_KEYWORD_SHOWCASE,
  SEO_GEO_PILLARS,
} from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";

const PILLAR_ICONS = [MapPin, Bot, TrendingUp];

export function ImproveAndGeoSection() {
  const [weeklyOrders, setWeeklyOrders] = useState(35);
  const avgOrderValue = 28;
  const appFeeRate = 0.28;
  const monthlySavings = Math.round(weeklyOrders * 4.33 * avgOrderValue * appFeeRate);
  const annualSavings = monthlySavings * 12;

  return (
    <section
      id="how-we-improve"
      className="border-b border-white/10 bg-[#0C0D10] py-16 text-[#FAF7F2] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Before vs After */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5BC41]/30 bg-[#171920] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            How We Improve Your Business
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-5xl">
            Stop Losing Local Customers to Outdated Sites &amp; App Fees.
          </h2>
          <p className="mt-3 text-base text-[#FAF7F2]/70">
            Most local SMEs have amazing products and service — their online
            presence just doesn&apos;t capture Google searchers yet. Here is the
            exact transformation Built by ATECH creates.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Before Card */}
          <div className="rounded-3xl border border-white/10 bg-[#14161C] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-rose-400 uppercase">
                  Before Built by ATECH
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                  What Costs Local SMEs Sales Every Week
                </h3>
              </div>
              <XCircle className="h-7 w-7 shrink-0 text-rose-400/80" />
            </div>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[#FAF7F2]/75">
              {BEFORE_AFTER.before.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After Card */}
          <div className="rounded-3xl border border-[#E5BC41]/45 bg-gradient-to-b from-[#1B1912] to-[#14161C] p-6 shadow-[0_0_50px_rgba(229,188,65,0.08)] sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E5BC41]/20 pb-4">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
                  With Built by ATECH
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2]">
                  Built to Convert &amp; Hands-Free to Run
                </h3>
              </div>
              <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-400" />
            </div>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[#FAF7F2]/90">
              {BEFORE_AFTER.after.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Commission Savings / ROI Estimator */}
        <div className="mt-8 rounded-3xl border border-[#E5BC41]/30 bg-gradient-to-r from-[#171611] via-[#14161C] to-[#11161A] p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
                <Calculator className="h-4 w-4" />
                Direct-Order ROI Estimator
              </span>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#FAF7F2]">
                See How Fast Your Website Pays for Itself.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/70 sm:text-sm">
                Move just <strong className="text-[#E5BC41]">{weeklyOrders} weekly orders</strong>{" "}
                (avg. ${avgOrderValue}) from ~28% delivery apps to direct website
                pickup or DM ordering:
              </p>
              <div className="mt-4">
                <label
                  htmlFor="roi-orders"
                  className="flex items-center justify-between text-xs font-semibold text-[#FAF7F2]/80"
                >
                  <span>Direct Weekly Orders via Your Website</span>
                  <span className="font-bold text-[#E5BC41]">
                    {weeklyOrders} orders / week
                  </span>
                </label>
                <input
                  id="roi-orders"
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={weeklyOrders}
                  onChange={(e) => setWeeklyOrders(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-[#E5BC41]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#0C0D10] p-4 text-center">
                <p className="text-[11px] font-bold tracking-wider text-[#FAF7F2]/60 uppercase">
                  Kept Monthly
                </p>
                <p className="mt-1 font-serif text-3xl font-extrabold text-emerald-400">
                  +${monthlySavings.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-[11px] text-[#FAF7F2]/60">
                  saved in app fees / mo
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5BC41]/35 bg-[#0C0D10] p-4 text-center">
                <p className="text-[11px] font-bold tracking-wider text-[#FAF7F2]/60 uppercase">
                  Kept Yearly
                </p>
                <p className="mt-1 font-serif text-3xl font-extrabold text-[#E5BC41]">
                  +${annualSavings.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-[11px] text-[#FAF7F2]/60">
                  back in your pocket / yr
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection("contact-form")}
                className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2.5 text-xs font-extrabold text-[#0C0D10] transition hover:bg-[#F4D05C]"
              >
                Start Keeping Your Margins
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Part 2: Google Keywords, Local SEO & GEO Services */}
        <div id="seo-geo" className="mt-20 scroll-mt-28">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-950/50 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-emerald-300 uppercase">
                Google Keywords · Local SEO · AI Search (GEO)
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl">
                Our Google SEO &amp; GEO Engine — So Both Google and AI
                Recommend You First.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#FAF7F2]/70">
              Today&apos;s customers type local keywords into Google{" "}
              <strong className="text-[#FAF7F2]">and</strong> ask ChatGPT,
              Gemini, and Perplexity where to buy nearby. We engineer your site
              to win both.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SEO_GEO_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Sparkles;
              return (
                <div
                  key={pillar.badge}
                  className="flex flex-col rounded-3xl border border-white/10 bg-[#14161C] p-6 transition hover:border-[#E5BC41]/45 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#E5BC41]/15 px-3 py-1 text-[11px] font-bold tracking-wider text-[#E5BC41] uppercase">
                      {pillar.badge}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-[#E5BC41]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-bold text-[#FAF7F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/70">
                    {pillar.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#FAF7F2]/85">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5BC41]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Visible Google Keywords Wall */}
          <div className="mt-8 rounded-3xl border border-white/10 bg-[#14161C] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-emerald-300 uppercase">
                  <Search className="h-3.5 w-3.5" />
                  High-Intent Google Searches We Target
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#FAF7F2] sm:text-2xl">
                  Real Local Keywords Customers Search Before Buying
                </h3>
              </div>
              <span className="text-xs font-medium text-[#FAF7F2]/60">
                Tailored to your exact suburb, city &amp; industry
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GOOGLE_KEYWORD_SHOWCASE.map((item) => (
                <div
                  key={item.query}
                  className="rounded-2xl border border-white/10 bg-[#0C0D10] p-3.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#FAF7F2]">
                    <Search className="h-3.5 w-3.5 shrink-0 text-[#E5BC41]" />
                    <span>&ldquo;{item.query}&rdquo;</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] font-semibold">
                    <span className="text-emerald-300">{item.intent}</span>
                    <span className="text-[#FAF7F2]/50">{item.region}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
