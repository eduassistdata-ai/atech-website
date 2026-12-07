"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, MessageSquare, Sparkles, ArrowRight } from "lucide-react";
import { ATECH_BRAND } from "@/data/atech";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { AtechLogo } from "./AtechLogo";
import { ClientBannerText } from "./ClientGreeting";
import { InstagramIcon } from "./Icons";

const NAV_LINKS = [
  { id: "work-samples", label: "Work" },
  { id: "why-atech", label: "Why Us" },
  { id: "start-from-zero", label: "No Website Yet?" },
  { id: "seo-geo", label: "SEO & GEO" },
  { id: "pricing", label: "Pricing" },
  { id: "team", label: "Team" },
  { id: "faq", label: "FAQ" },
];

export function NavbarAndNotice() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Slim, Non-Sticky Top Announcement Strip */}
      <div className="border-b border-[#E5BC41]/20 bg-gradient-to-r from-[#16130C] via-[#1E1910] to-[#16130C] px-4 py-2 text-center text-xs text-[#FAF7F2]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#E5BC41]">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <ClientBannerText />
          </span>
          <span className="hidden text-[#FAF7F2]/35 sm:inline">|</span>
          <span className="text-[#FAF7F2]/80">
            Check your DM or submit any changes below — our team will add, edit,
            or remove anything for you.
          </span>
          <button
            type="button"
            onClick={() => scrollToSection("contact-form")}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#E5BC41]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#E5BC41] ring-1 ring-[#E5BC41]/40 transition hover:bg-[#E5BC41] hover:text-[#0C0D10]"
          >
            Talk to Our Team
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Sleek Sticky Glass Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-white/12 bg-[#0C0D10]/92 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border-b border-white/8 bg-[#0C0D10]/85 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Built by ATECH Home"
            className="cursor-pointer text-left focus:outline-none"
          >
            <AtechLogo size="sm" showSub />
          </button>

          <nav
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#14161D]/90 px-2 py-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold text-[#FAF7F2]/80 transition hover:bg-white/8 hover:text-[#E5BC41]"
              >
                {link.label}
              </button>
            ))}
            <Link
              href="/blog"
              className="rounded-full px-3 py-1.5 text-xs font-bold text-[#E5BC41] transition hover:bg-white/8"
            >
              Guides (300)
            </Link>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={ATECH_BRAND.contact.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#15171D] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#E5BC41]/60 hover:text-[#E5BC41]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#E5BC41]" />
              DM Team
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("contact-form")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2 text-xs font-extrabold text-[#0C0D10] shadow-[0_6px_20px_rgba(229,188,65,0.28)] transition hover:bg-[#F4D05C]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Talk to Our Team
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#15171D] p-2 text-[#FAF7F2] lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#12141A] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    scrollToSection(link.id);
                  }}
                  className="cursor-pointer rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-[#FAF7F2]/90 hover:bg-white/5 hover:text-[#E5BC41]"
                >
                  {link.label}
                </button>
              ))}
              <Link
                href="/blog"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-bold text-[#E5BC41] hover:bg-white/5"
              >
                SME Growth Guides (300)
              </Link>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    scrollToSection("contact-form");
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2.5 text-xs font-extrabold text-[#0C0D10]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Talk to Our Team
                </button>
                <a
                  href={ATECH_BRAND.contact.instagramDmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5BC41]/40 bg-[#1B1E26] px-4 py-2.5 text-xs font-semibold text-[#E5BC41]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  DM Team on Instagram
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
