"use client";

import { useState } from "react";
import { Menu, X, MessageSquare, Sparkles, ArrowRight } from "lucide-react";
import { ATECH_BRAND } from "@/data/atech";
import { AtechLogo } from "./AtechLogo";
import { ClientBannerText } from "./ClientGreeting";
import { InstagramIcon } from "./Icons";

const NAV_LINKS = [
  { href: "#work-samples", label: "Work Samples" },
  { href: "#start-from-zero", label: "No Website Yet?" },
  { href: "#seo-geo", label: "SEO & GEO" },
  { href: "#pricing", label: "Pricing" },
  { href: "#team", label: "Our Team" },
  { href: "#faq", label: "FAQ" },
];

export function NavbarAndNotice() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50">
      {/* Personalized / Outreach DM Banner */}
      <div className="border-b border-[#E5BC41]/25 bg-gradient-to-r from-[#1A160D] via-[#221C10] to-[#1A160D] px-4 py-2.5 text-center text-xs text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#E5BC41]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <ClientBannerText />
          </span>
          <span className="text-[#FAF7F2]/85">
            Check your Instagram DM from{" "}
            <a
              href={ATECH_BRAND.contact.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#E5BC41] underline decoration-[#E5BC41]/50 underline-offset-2 hover:text-[#F4D05C]"
            >
              {ATECH_BRAND.contact.instagramHandle}
            </a>{" "}
            or tell our team anything to add, edit, or remove.
          </span>
          <a
            href="#contact-form"
            className="inline-flex items-center gap-1 rounded-full bg-[#E5BC41] px-2.5 py-0.5 text-[11px] font-bold text-[#0C0D10] transition hover:bg-[#F4D05C]"
          >
            Request Changes
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header className="border-b border-white/10 bg-[#0C0D10]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" aria-label="ATECH Home">
            <AtechLogo size="md" showSub />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#FAF7F2]/80 transition hover:text-[#E5BC41]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={ATECH_BRAND.contact.instagramProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#15171D] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#E5BC41]/60 hover:text-[#E5BC41]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#E5BC41]" />
              DM {ATECH_BRAND.contact.instagramHandle}
            </a>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2 text-xs font-bold text-[#0C0D10] transition hover:bg-[#F4D05C]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Talk to Our Team
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#15171D] p-2 text-[#FAF7F2] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#12141A] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#FAF7F2]/90 hover:bg-white/5 hover:text-[#E5BC41]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href="#contact-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2.5 text-xs font-bold text-[#0C0D10]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Talk to Our Team
                </a>
                <a
                  href={ATECH_BRAND.contact.instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5BC41]/40 bg-[#1B1E26] px-4 py-2.5 text-xs font-semibold text-[#E5BC41]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  DM {ATECH_BRAND.contact.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
