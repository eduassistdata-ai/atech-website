"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  X,
} from "lucide-react";
import { ATECH_BRAND, FAQS, WORK_SAMPLES } from "@/data/atech";
import { scrollToSection } from "@/lib/scroll";
import { AtechLogo } from "./AtechLogo";
import { InstagramIcon } from "./Icons";

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);

  return (
    <>
      {/* FAQ Section */}
      <section
        id="faq"
        className="scroll-mt-24 border-b border-white/10 bg-[#0C0D10] py-16 text-[#FAF7F2] sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
              Common Questions
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
              Everything SME Owners Ask Before Hiring Us.
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#14161C]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#FAF7F2] transition hover:text-[#E5BC41] sm:px-6 sm:text-base"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#E5BC41] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 py-4 text-xs leading-relaxed text-[#FAF7F2]/75 sm:px-6 sm:text-sm">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Final High-Trust Closing Banner */}
          <div className="mt-14 rounded-3xl border border-[#E5BC41]/40 bg-gradient-to-br from-[#1F1B12] via-[#14161C] to-[#111319] p-7 text-center sm:p-10">
            <h3 className="font-serif text-2xl font-bold text-[#FAF7F2] sm:text-3xl">
              Focus on Your Craft. We Handle Your Digital World For You.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#FAF7F2]/75">
              Whether you&apos;re in the USA, UK, Australia, or New Zealand —
              message our team today to tweak your preview or launch your new
              bakery or SME website.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("contact-form")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E5BC41] px-6 py-3 text-xs font-extrabold text-[#0C0D10] transition hover:bg-[#F4D05C]"
              >
                <MessageSquare className="h-4 w-4" />
                Talk to Our Team
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={ATECH_BRAND.contact.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#15171D] px-6 py-3 text-xs font-bold text-[#FAF7F2] transition hover:border-[#E5BC41] hover:text-[#E5BC41]"
              >
                <InstagramIcon className="h-4 w-4 text-[#E5BC41]" />
                DM Team on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#08090B] py-12 text-[#FAF7F2]/75">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <AtechLogo size="lg" showSub />
              <p className="mt-4 max-w-md text-xs leading-relaxed text-[#FAF7F2]/65 sm:text-sm">
                {ATECH_BRAND.description}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#14161C] px-3.5 py-1.5 text-xs font-semibold text-[#FAF7F2]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#E5BC41]" />
                USA • UK • Australia • New Zealand • Canada
              </div>
            </div>

            <div>
              <h4 className="font-serif text-base font-bold text-[#E5BC41]">
                Live Work Samples
              </h4>
              <ul className="mt-3 space-y-2 text-xs">
                {WORK_SAMPLES.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#FAF7F2]/80 hover:text-[#E5BC41]"
                    >
                      <span>
                        {s.name} ({s.countryCode})
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
                <li>
                  <Link href="/blog" className="font-semibold text-[#E5BC41] hover:underline">
                    300 E-E-A-T Bakery &amp; SME Guides (/blog)
                  </Link>
                </li>
                <li>
                  <a href="/llms.txt" className="hover:text-[#E5BC41]">
                    llms.txt (AI Search Profile)
                  </a>
                </li>
                <li>
                  <a href="/sitemap.xml" className="hover:text-[#E5BC41]">
                    sitemap.xml
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-base font-bold text-[#E5BC41]">
                Connect With ATECH
              </h4>
              <ul className="mt-3 space-y-2.5 text-xs">
                <li>
                  <a
                    href={ATECH_BRAND.contact.instagramDmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#FAF7F2] hover:text-[#E5BC41]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-[#E5BC41]" />
                    Direct Instagram DM (Team Member)
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact-form")}
                    className="inline-flex cursor-pointer items-center gap-2 font-semibold text-[#FAF7F2]/80 hover:text-[#E5BC41]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#E5BC41]" />
                    Talk to Our Team / Request Edits
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("start-from-zero")}
                    className="cursor-pointer hover:text-[#E5BC41]"
                  >
                    No Website Yet? SME Blueprints
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection("pricing")}
                    className="cursor-pointer hover:text-[#E5BC41]"
                  >
                    SME Pricing (USD / GBP / AUD / NZD)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-[#FAF7F2]/55 sm:flex-row">
            <span>
              © {new Date().getFullYear()} Built by ATECH (builtbyatech.vercel.app). All rights
              reserved.
            </span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="hover:text-[#E5BC41]"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="hover:text-[#E5BC41]"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Concise Privacy / Terms Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 bg-[#14161C] p-6 text-[#FAF7F2] shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="absolute top-5 right-5 rounded-full border border-white/15 p-1.5 text-[#FAF7F2]/75 hover:text-[#E5BC41]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            {legalModal === "privacy" ? (
              <div className="space-y-3 text-xs leading-relaxed text-[#FAF7F2]/80 sm:text-sm">
                <h3 className="font-serif text-2xl font-bold text-[#FAF7F2]">
                  Privacy Policy
                </h3>
                <p>
                  ATECH respects your privacy across the USA, UK (GDPR),
                  Australia (Privacy Act), New Zealand, and worldwide.
                </p>
                <p>
                  Information submitted via our inquiry form (your name,
                  business name, contact handle/email, and requested edits or
                  questions) is used solely to reply to your inquiry, customize
                  your preview website, and deliver requested services. We never
                  sell or share your contact details with third-party marketers.
                </p>
                <p>
                  To request deletion of any inquiry data, submit a quick
                  deletion request via the Talk to Our Team form on this site.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-xs leading-relaxed text-[#FAF7F2]/80 sm:text-sm">
                <h3 className="font-serif text-2xl font-bold text-[#FAF7F2]">
                  Service Terms
                </h3>
                <p>
                  ATECH provides custom website builds (one-time investment) and
                  optional monthly care &amp; SEO/GEO subscriptions for small
                  and medium businesses.
                </p>
                <p>
                  Clients retain 100% ownership of their registered domain names,
                  brand trademarks, photography, and business copy. Monthly care
                  subscriptions cover managed hosting, uptime monitoring, and
                  routine text, photo, menu, price, and seasonal edits — and may
                  be paused or cancelled anytime with no long-term lock-in.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
