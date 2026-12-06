"use client";

import { ArrowRight, Globe2, Sparkles, Users } from "lucide-react";
import { ATECH_BRAND, PROCESS_STEPS, TEAM_MEMBERS } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";
import { InstagramIcon } from "./Icons";

export function TeamAndProcessSection() {
  return (
    <section
      id="team"
      className="scroll-mt-24 border-b border-white/10 bg-[#0C0D10] py-16 text-[#FAF7F2] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: 4-Step Process */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5BC41]/30 bg-[#171920] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Zero-Stress Process
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
            How We Take Everything Off Your Plate in 4 Simple Steps.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-white/10 bg-[#14161C] p-6"
            >
              <span className="font-serif text-3xl font-extrabold text-[#E5BC41]">
                {item.step}
              </span>
              <h3 className="mt-3 font-serif text-lg font-bold text-[#FAF7F2]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/70 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Part 2: About Our Team */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
                <Users className="h-3.5 w-3.5" />
                About Our Team
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
                Talk Directly to the Builders Behind Your Website.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/70 sm:text-base">
                No faceless ticket queues or confusing handoffs. You work
                directly with Ahtesham and our dedicated design, engineering,
                and SEO/GEO growth specialists.
              </p>
            </div>
            <a
              href={ATECH_BRAND.contact.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#E5BC41]/40 bg-[#171920] px-5 py-2.5 text-xs font-bold text-[#E5BC41] transition hover:bg-[#E5BC41] hover:text-[#0C0D10] md:self-auto"
            >
              <InstagramIcon className="h-4 w-4" />
              Message Ahtesham ({ATECH_BRAND.contact.instagramHandle})
            </a>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <div
                key={member.name}
                className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                  index === 0
                    ? "border border-[#E5BC41]/50 bg-gradient-to-b from-[#1E1A11] to-[#14161C]"
                    : "border border-white/10 bg-[#14161C]"
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-[#E5BC41]/15 px-3 py-1 text-[11px] font-bold text-[#E5BC41]">
                    {member.badge}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#FAF7F2]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#FAF7F2]/60">
                    {member.role}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#FAF7F2]/80">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 text-xs font-semibold text-[#E5BC41]">
                  {member.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Global Countries We Serve */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-[#14161C] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
                <Globe2 className="h-3.5 w-3.5" />
                International SME Coverage
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                Serving USA, UK, Australia, New Zealand &amp; Similar Markets
              </h3>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection("contact-form")}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#E5BC41] hover:underline"
            >
              Start a conversation in your timezone
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ATECH_BRAND.regions.map((reg) => (
              <div
                key={reg.code}
                className="rounded-2xl border border-white/10 bg-[#0C0D10] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#E5BC41]/15 text-[11px] font-extrabold text-[#E5BC41]">
                    {reg.code}
                  </span>
                  <span className="text-sm font-bold text-[#FAF7F2]">
                    {reg.name}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#FAF7F2]/65">
                  {reg.cities}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
