"use client";

import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sparkles, Store } from "lucide-react";
import { INDUSTRIES, WORK_SAMPLES } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";

export function WorkSamplesSection({
  onSelectProjectInterest,
}: {
  onSelectProjectInterest: (label: string) => void;
}) {
  return (
    <section
      id="work-samples"
      className="border-b border-[#0C0D10]/10 bg-[#FAF7F2] py-16 text-[#0C0D10] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0C0D10]/15 bg-white px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#9A7410] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Our Live Work Samples
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#0C0D10] sm:text-4xl lg:text-5xl">
              Real Bakery Websites Built to Win Local Customers.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0C0D10]/70">
              Explore live storefronts engineered by ATECH for iconic bakeries in
              New York and Sydney — complete with custom order builders, direct
              zero-commission ordering, and full Google SEO + AI Search (GEO).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectProjectInterest("Custom Website Build (Like Work Samples)");
              scrollToSection("contact-form");
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-full bg-[#0C0D10] px-5 py-3 text-xs font-bold text-[#FAF7F2] transition hover:bg-[#1E212B] md:self-auto"
          >
            Want This for Your Business?
            <ArrowUpRight className="h-4 w-4 text-[#E5BC41]" />
          </button>
        </div>

        {/* Two Featured Live Work Samples */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {WORK_SAMPLES.map((sample) => (
            <article
              key={sample.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#0C0D10]/12 bg-white shadow-[0_20px_50px_rgba(12,13,16,0.06)] transition hover:shadow-[0_24px_60px_rgba(12,13,16,0.11)]"
            >
              {/* Dual Photo Showcase Header */}
              <div className="grid grid-cols-12 gap-1.5 bg-[#0C0D10] p-1.5">
                <div className="relative col-span-8 h-56 overflow-hidden rounded-2xl sm:h-64">
                  <Image
                    src={sample.heroImage}
                    alt={`${sample.name} storefront showcase`}
                    fill
                    sizes="(max-width: 1024px) 66vw, 420px"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-[#0C0D10]/85 px-3 py-1 text-[11px] font-bold text-[#E5BC41] backdrop-blur-sm">
                      {sample.countryCode} • {sample.location}
                    </span>
                  </div>
                </div>
                <div className="relative col-span-4 h-56 overflow-hidden rounded-2xl sm:h-64">
                  <Image
                    src={sample.secondaryImage}
                    alt={`${sample.name} menu spread`}
                    fill
                    sizes="(max-width: 1024px) 34vw, 220px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-[#0C0D10]/10 bg-[#FAF7F2]">
                      <Image
                        src={sample.logoImage}
                        alt={`${sample.name} logo`}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#0C0D10]">
                        {sample.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#9A7410]">
                        {sample.niche}
                      </p>
                    </div>
                  </div>
                  <a
                    href={sample.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#0C0D10]/15 bg-[#FAF7F2] px-3.5 py-2 text-xs font-bold text-[#0C0D10] transition hover:border-[#0C0D10] hover:bg-[#0C0D10] hover:text-[#FAF7F2]"
                  >
                    Live Preview
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#0C0D10]/75">
                  {sample.summary}
                </p>

                {/* Impact Badges */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {sample.impactBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-[#F2ECE2] px-3 py-1 text-[11px] font-bold text-[#0C0D10]/85"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Deliverables */}
                <ul className="mt-5 space-y-2 border-t border-[#0C0D10]/10 pt-5 text-xs text-[#0C0D10]/80 sm:text-sm">
                  {sample.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                  <a
                    href={sample.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0C0D10] underline decoration-[#E5BC41] decoration-2 underline-offset-4 hover:text-[#9A7410]"
                  >
                    Open {sample.liveUrl.replace("https://", "")}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProjectInterest(
                        `Build a site inspired by ${sample.name}`
                      );
                      scrollToSection("contact-form");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2 text-xs font-bold text-[#0C0D10] transition hover:bg-[#F4D05C]"
                  >
                    Build Mine Like This
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* All SME Verticals We Serve */}
        <div className="mt-16 rounded-3xl border border-[#0C0D10]/10 bg-[#F2ECE2]/75 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#9A7410] uppercase">
                <Store className="h-3.5 w-3.5" />
                Not Just Bakeries — Built for Every Local SME
              </span>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#0C0D10] sm:text-3xl">
                We Provide Complete Websites for All Small &amp; Medium Businesses
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#0C0D10]/70 sm:text-sm">
              Whether you bake fresh daily, run a neighborhood clinic, or serve
              local homeowners — we build your site and handle ongoing updates
              so you never worry about tech.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.title}
                className="rounded-2xl border border-[#0C0D10]/10 bg-white p-5 transition hover:border-[#E5BC41]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-serif text-lg font-bold text-[#0C0D10]">
                    {ind.title}
                  </h4>
                  <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[10px] font-bold text-[#9A7410]">
                    {ind.tag}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#0C0D10]/70 sm:text-sm">
                  {ind.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
