"use client";

import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  DollarSign,
  Minus,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { AGENCY_COMPARISON, VALUE_AND_SAVINGS } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";

const VALUE_ICONS = [DollarSign, TrendingUp, Search, Clock];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-atech"
      className="scroll-mt-20 border-b border-[#0C0D10]/10 bg-[#F4EFE6] py-16 text-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0C0D10]/15 bg-white px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
              <Award className="h-3.5 w-3.5" />
              Why Businesses Choose Built by ATECH
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#0C0D10] sm:text-4xl lg:text-5xl">
              Where We Save You Real Money — And Bring Measurable Value Every
              Month.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0C0D10]/70">
              A website shouldn&apos;t be an expense sitting online collecting
              dust. We engineer every build to cut third-party fees, capture
              free Google &amp; AI search demand, and give busy owners their
              time back.
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("pricing")}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-[#0C0D10] px-5 py-3 text-xs font-bold text-[#E5BC41] transition hover:bg-[#1E212B] lg:self-auto"
          >
            See Transparent Pricing
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 4 Concrete Savings & Value Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_AND_SAVINGS.map((item, idx) => {
            const Icon = VALUE_ICONS[idx] ?? ShieldCheck;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-3xl border border-[#0C0D10]/12 bg-white p-6 shadow-[0_14px_40px_rgba(12,13,16,0.05)] transition hover:-translate-y-0.5 hover:border-[#E5BC41]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#0C0D10] px-3 py-1 text-xs font-extrabold text-[#E5BC41]">
                      {item.metric}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF7F2] text-[#9A7410]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] font-bold tracking-wider text-[#9A7410] uppercase">
                    {item.label}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-[#0C0D10]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#0C0D10]/70 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Table: Built by ATECH vs DIY vs Traditional Agencies */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#0C0D10]/12 bg-white shadow-[0_18px_50px_rgba(12,13,16,0.06)]">
          <div className="border-b border-[#0C0D10]/10 bg-[#0C0D10] px-6 py-5 text-[#FAF7F2] sm:px-8">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
              Honest Side-by-Side Comparison
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold">
              Built by ATECH vs. DIY Builders vs. Traditional Agencies
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#0C0D10]/10 bg-[#FAF7F2]">
                  <th className="px-6 py-4 font-bold text-[#0C0D10]/70">
                    What Matters to Your Business
                  </th>
                  <th className="bg-[#0C0D10]/[0.04] px-6 py-4 font-extrabold text-[#0C0D10]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-[#9A7410]" />
                      Built by ATECH
                    </span>
                  </th>
                  <th className="px-6 py-4 font-bold text-[#0C0D10]/60">
                    DIY (Wix / Squarespace)
                  </th>
                  <th className="px-6 py-4 font-bold text-[#0C0D10]/60">
                    Traditional Agency
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0C0D10]/10">
                {AGENCY_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-semibold text-[#0C0D10]">
                      {row.feature}
                    </td>
                    <td className="bg-emerald-50/60 px-6 py-4 font-bold text-[#0C0D10]">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{row.atech}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#0C0D10]/65">
                      <span className="inline-flex items-start gap-1.5">
                        <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0C0D10]/40" />
                        <span>{row.diy}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#0C0D10]/65">
                      <span className="inline-flex items-start gap-1.5">
                        <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0C0D10]/40" />
                        <span>{row.agency}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
