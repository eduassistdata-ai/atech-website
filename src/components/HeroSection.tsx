"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { ATECH_BRAND, WORK_SAMPLES } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";
import { ClientHeroGreeting } from "./ClientGreeting";
import { InstagramIcon } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#0C0D10] pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Ambient Editorial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#E5BC41]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Core Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E5BC41]/30 bg-[#171920] px-3.5 py-1.5 text-xs font-semibold text-[#E5BC41]">
              <Globe2 className="h-3.5 w-3.5" />
              <span>
                Serving Bakeries &amp; Local SMEs in USA • UK • Australia • New
                Zealand &amp; Beyond
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl leading-[1.08] font-bold tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-[56px]">
              We Build Websites for{" "}
              <span className="text-[#E5BC41]">Bakeries &amp; Local SMEs</span>{" "}
              — And Handle Your Digital World For You.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/75 sm:text-lg">
              <ClientHeroGreeting />
              We design, build, host, and grow fast mobile-first websites with
              built-in <strong className="text-[#FAF7F2]">Local SEO</strong> and{" "}
              <strong className="text-[#FAF7F2]">AI Search (GEO)</strong> — so
              you get direct orders and inquiries without paying third-party app
              commissions or touching a single line of code.
            </p>

            {/* Dual-Path Welcome Box: Preview Recipients + First-Time Website Builders */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5BC41]/35 bg-[#161512] p-4">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#E5BC41]" />
                  <div className="text-xs leading-relaxed text-[#FAF7F2]/80">
                    <p className="font-bold text-[#FAF7F2]">
                      Have a preview site from our DM?
                    </p>
                    <p className="mt-1">
                      Check your Instagram DM from{" "}
                      <a
                        href={ATECH_BRAND.contact.instagramProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#E5BC41] underline decoration-[#E5BC41]/50 underline-offset-2"
                      >
                        {ATECH_BRAND.contact.instagramHandle}
                      </a>{" "}
                      or submit below to add, edit, or remove anything.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-400/30 bg-[#111816] p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div className="text-xs leading-relaxed text-[#FAF7F2]/80">
                    <p className="font-bold text-[#FAF7F2]">
                      Don&apos;t have a website yet?
                    </p>
                    <p className="mt-1">
                      We build your very first SME website from scratch —{" "}
                      <button
                        type="button"
                        onClick={() => scrollToSection("start-from-zero")}
                        className="cursor-pointer font-bold text-emerald-300 underline decoration-emerald-400/50 underline-offset-2 hover:text-emerald-200"
                      >
                        see your tailored blueprint
                      </button>{" "}
                      in 30 seconds.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("contact-form")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E5BC41] px-6 py-3.5 text-sm font-bold text-[#0C0D10] shadow-[0_12px_32px_rgba(229,188,65,0.28)] transition hover:bg-[#F4D05C]"
              >
                Talk to Our Team / Request Edits
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={ATECH_BRAND.contact.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#15171D] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] transition hover:border-[#E5BC41] hover:text-[#E5BC41]"
              >
                <InstagramIcon className="h-4 w-4 text-[#E5BC41]" />
                DM Ahtesham ({ATECH_BRAND.contact.instagramHandle})
              </a>
            </div>

            {/* Compact Value Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
              {[
                { icon: Zap, label: "100% Done-For-You" },
                { icon: ShieldCheck, label: "0% App Commissions" },
                { icon: Globe2, label: "Google SEO + AI GEO" },
                { icon: CheckCircle2, label: "24–48h Team Edits" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-xs font-semibold text-[#FAF7F2]/80"
                >
                  <item.icon className="h-4 w-4 shrink-0 text-[#E5BC41]" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Live Work Preview Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/12 bg-[#14161C] p-4 shadow-2xl sm:p-5">
              <div className="mb-3.5 flex items-center justify-between px-1">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#E5BC41] uppercase">
                    Live Bakery Builds
                  </p>
                  <p className="text-xs text-[#FAF7F2]/65">
                    Real sites shipped across the US &amp; Australia
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToSection("work-samples")}
                  className="cursor-pointer text-xs font-semibold text-[#E5BC41] hover:underline"
                >
                  See details ↓
                </button>
              </div>

              <div className="space-y-3.5">
                {WORK_SAMPLES.map((sample) => (
                  <a
                    key={sample.id}
                    href={sample.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-[#0C0D10] transition hover:border-[#E5BC41]/60"
                  >
                    <div className="relative h-44 w-full overflow-hidden">
                      <Image
                        src={sample.heroImage}
                        alt={`${sample.name} website built by ATECH`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 460px"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D10] via-[#0C0D10]/35 to-transparent" />

                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="rounded-full bg-[#0C0D10]/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#E5BC41] uppercase backdrop-blur-sm">
                          {sample.countryCode}
                        </span>
                        <span className="rounded-full border border-emerald-400/40 bg-emerald-950/80 px-2.5 py-1 text-[10px] font-semibold text-emerald-300 backdrop-blur-sm">
                          Live Site
                        </span>
                      </div>

                      <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white">
                            <Image
                              src={sample.logoImage}
                              alt={`${sample.name} logo`}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h2 className="font-serif text-base font-bold text-[#FAF7F2]">
                              {sample.name}
                            </h2>
                            <p className="text-[11px] text-[#FAF7F2]/75">
                              {sample.location}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E5BC41] px-3 py-1.5 text-[11px] font-bold text-[#0C0D10] transition group-hover:bg-[#F4D05C]">
                          Visit
                          <ExternalLink className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
