"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Rocket,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { SME_BLUEPRINTS, SmeBlueprint } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";

export function NoWebsiteBlueprintSection({
  onSelectBlueprint,
}: {
  onSelectBlueprint: (blueprint: SmeBlueprint) => void;
}) {
  const [activeId, setActiveId] = useState<string>(SME_BLUEPRINTS[0].id);
  const current =
    SME_BLUEPRINTS.find((b) => b.id === activeId) ?? SME_BLUEPRINTS[0];

  return (
    <section
      id="start-from-zero"
      className="scroll-mt-24 border-b border-white/10 bg-[#101218] py-16 text-[#FAF7F2] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-950/60 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-emerald-300 uppercase">
              <Rocket className="h-3.5 w-3.5" />
              No Website Yet? Start From Zero
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-4xl lg:text-5xl">
              Never Built a Website Before? We Build One Made{" "}
              <span className="text-[#E5BC41]">Specifically for Your SME.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#FAF7F2]/75">
              Relying only on Instagram, Facebook, or word-of-mouth? Pick your
              business type below to see the exact website features and{" "}
              <strong className="text-[#FAF7F2]">Google keywords</strong> we
              engineer from scratch so your first website brings customers from
              day one.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5BC41]/30 bg-[#171611] px-4 py-3 text-xs text-[#FAF7F2]/85">
            <span className="font-bold text-[#E5BC41]">Zero tech stress:</span>{" "}
            We write the copy, format your menu/services, connect your domain
            &amp; launch for you.
          </div>
        </div>

        {/* Interactive Business-Type Selector Pills */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Choose your business type"
        >
          {SME_BLUEPRINTS.map((bp) => {
            const active = bp.id === current.id;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(bp.id)}
                className={`rounded-full border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "border-[#E5BC41] bg-[#E5BC41] text-[#0C0D10] shadow-[0_8px_24px_rgba(229,188,65,0.25)]"
                    : "border-white/15 bg-[#161922] text-[#FAF7F2]/80 hover:border-[#E5BC41]/50 hover:text-[#FAF7F2]"
                }`}
              >
                {bp.label}
              </button>
            );
          })}
        </div>

        {/* Active SME Blueprint Detail Card */}
        <div className="mt-6 grid gap-6 rounded-3xl border border-white/12 bg-[#161922] p-6 shadow-2xl sm:p-8 lg:grid-cols-12">
          {/* Left: Blueprint Features */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#E5BC41]/15 px-3 py-1 text-[11px] font-bold text-[#E5BC41] uppercase">
                Tailored Blueprint · {current.label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0C0D10] px-3 py-1 text-[11px] font-semibold text-[#FAF7F2]/80">
                <Clock className="h-3 w-3 text-[#E5BC41]" />
                Launch in {current.launchTime}
              </span>
            </div>

            <h3 className="mt-4 font-serif text-2xl font-bold text-[#FAF7F2] sm:text-3xl">
              {current.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/70">
              {current.perfectFor}
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
                What We Build Into Your First Website
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#FAF7F2]/90">
                {current.mustHaveFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Target Google Keywords + Conversion Outcome + CTA */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#0C0D10] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-emerald-300 uppercase">
                <Search className="h-4 w-4" />
                Target Google Keywords Included
              </div>
              <p className="mt-1.5 text-xs text-[#FAF7F2]/65">
                Examples of high-intent local searches we optimize your site to
                capture in your suburb &amp; city:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {current.googleKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-200"
                  >
                    <Search className="h-3 w-3 text-emerald-400" />
                    &ldquo;{kw}&rdquo;
                  </span>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-[#E5BC41]/25 bg-[#161510] p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E5BC41]">
                  <Target className="h-4 w-4" />
                  Core Business Outcome
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/85 sm:text-sm">
                  {current.conversionGoal}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSelectBlueprint(current);
                  scrollToSection("contact-form");
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E5BC41] px-5 py-3.5 text-xs font-extrabold text-[#0C0D10] transition hover:bg-[#F4D05C]"
              >
                <Sparkles className="h-4 w-4" />
                Build My {current.label} Website
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-[11px] text-[#FAF7F2]/55">
                No existing website required • Preview before going live
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
