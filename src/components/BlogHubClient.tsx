"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Globe2,
  Search,
  Sparkles,
} from "lucide-react";
import { BLOG_PILLARS } from "@/data/blog-pillars";
import { BlogRegion } from "@/data/blog-seeds";
import { BlogSummary } from "@/data/blogs";
import { ATECH_BRAND } from "@/data/atech";
import { AtechLogo } from "./AtechLogo";
import { InstagramIcon } from "./Icons";

const REGIONS: ("All" | BlogRegion)[] = [
  "All",
  "Australia",
  "USA",
  "UK",
  "New Zealand",
  "Global SME",
];

const PAGE_SIZE = 18;

export function BlogHubClient({ articles }: { articles: BlogSummary[] }) {
  const [query, setQuery] = useState("");
  const [selectedPillar, setSelectedPillar] = useState<string>("all");
  const [selectedRegion, setSelectedRegion] = useState<"All" | BlogRegion>(
    "All"
  );
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((art) => {
      if (selectedPillar !== "all" && art.pillarId !== selectedPillar) {
        return false;
      }
      if (selectedRegion !== "All" && art.region !== selectedRegion) {
        return false;
      }
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.keyword.toLowerCase().includes(q) ||
        art.pillarName.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q)
      );
    });
  }, [articles, query, selectedPillar, selectedRegion]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  function handleSelectPillar(id: string) {
    setSelectedPillar(id);
    setPage(1);
  }

  function handleSelectRegion(reg: "All" | BlogRegion) {
    setSelectedRegion(reg);
    setPage(1);
  }

  function handleQueryChange(val: string) {
    setQuery(val);
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-[#0C0D10] text-[#FAF7F2]">
      {/* Sleek Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0C0D10]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Back to Built by ATECH Home">
            <AtechLogo size="sm" showSub />
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#15171D] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition hover:border-[#E5BC41]/60 hover:text-[#E5BC41]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>
            <a
              href={ATECH_BRAND.contact.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2 text-xs font-extrabold text-[#0C0D10] transition hover:bg-[#F4D05C]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              DM Team
            </a>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#13151B] to-[#0C0D10] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5BC41]/35 bg-[#1B1912] px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
                <BookOpen className="h-3.5 w-3.5" />
                {articles.length} E-E-A-T Bakery &amp; SME Growth Guides
              </span>
              <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#FAF7F2] sm:text-5xl">
                Real Playbooks for Bakeries &amp; Local SMEs — Built From Real
                Operator Struggles.
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
                Actionable, zero-fluff guides covering bakery websites, beating
                30% UberEats/DoorDash fees, custom recipe-costing ERPs, remote
                back-office paperwork relief, Google Local SEO, and AI Search
                (GEO) across Australia, USA, UK &amp; New Zealand.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:max-w-sm">
              <label htmlFor="blog-search" className="sr-only">
                Search 300 E-E-A-T guides
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#E5BC41]" />
                <input
                  id="blog-search"
                  type="search"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search UberEats, ERP, Xero, GEO, Sydney..."
                  className="w-full rounded-full border border-white/15 bg-[#15171D] py-3 pr-4 pl-11 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/45 focus:border-[#E5BC41] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 10 Pillar Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectPillar("all")}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                selectedPillar === "all"
                  ? "border-[#E5BC41] bg-[#E5BC41] text-[#0C0D10]"
                  : "border-white/15 bg-[#15171D] text-[#FAF7F2]/80 hover:border-[#E5BC41]/50"
              }`}
            >
              All Topics ({articles.length})
            </button>
            {BLOG_PILLARS.map((pillar) => {
              const active = selectedPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#E5BC41] bg-[#E5BC41] text-[#0C0D10]"
                      : "border-white/15 bg-[#15171D] text-[#FAF7F2]/80 hover:border-[#E5BC41]/50"
                  }`}
                >
                  {pillar.shortName}
                </button>
              );
            })}
          </div>

          {/* Region Filter Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-[#FAF7F2]/55 uppercase">
                <Globe2 className="h-3.5 w-3.5 text-[#E5BC41]" />
                Region:
              </span>
              {REGIONS.map((reg) => {
                const active = selectedRegion === reg;
                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => handleSelectRegion(reg)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      active
                        ? "bg-white text-[#0C0D10]"
                        : "bg-white/5 text-[#FAF7F2]/75 hover:bg-white/10"
                    }`}
                  >
                    {reg}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-semibold text-[#FAF7F2]/65">
              Showing{" "}
              <strong className="text-[#E5BC41]">{filtered.length}</strong>{" "}
              guide{filtered.length === 1 ? "" : "s"} · Page {safePage} of{" "}
              {totalPages}
            </p>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {pageItems.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#14161C] p-10 text-center">
            <p className="font-serif text-xl font-bold text-[#FAF7F2]">
              No matching guides found.
            </p>
            <p className="mt-2 text-sm text-[#FAF7F2]/65">
              Try clearing your search or switching back to All Topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedPillar("all");
                setSelectedRegion("All");
                setPage(1);
              }}
              className="mt-4 cursor-pointer rounded-full bg-[#E5BC41] px-5 py-2.5 text-xs font-extrabold text-[#0C0D10]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#14161C] p-6 transition hover:-translate-y-0.5 hover:border-[#E5BC41]/60 hover:bg-[#181B23]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E5BC41]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#E5BC41] uppercase">
                      {article.pillarBadge}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#0C0D10] px-2.5 py-0.5 text-[10px] font-semibold text-[#FAF7F2]/70">
                      {article.region}
                    </span>
                  </div>

                  <h2 className="mt-3.5 font-serif text-lg font-bold leading-snug text-[#FAF7F2] transition group-hover:text-[#E5BC41]">
                    {article.title}
                  </h2>

                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#FAF7F2]/70">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-semibold text-[#FAF7F2]/60">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#E5BC41]" />
                    {article.readMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#E5BC41] transition group-hover:translate-x-0.5">
                    Read Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setPage(Math.max(1, safePage - 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-[#15171D] px-4 py-2 text-xs font-bold text-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>

            <span className="rounded-full border border-[#E5BC41]/30 bg-[#1B1912] px-4 py-2 text-xs font-bold text-[#E5BC41]">
              Page {safePage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setPage(Math.min(totalPages, safePage + 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-[#15171D] px-4 py-2 text-xs font-bold text-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl border border-[#E5BC41]/35 bg-gradient-to-r from-[#1B1810] via-[#14161C] to-[#11151B] p-7 text-center sm:p-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#E5BC41] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            You Bake &amp; Serve — We Handle the Rest
          </span>
          <h3 className="mt-2 font-serif text-2xl font-bold text-[#FAF7F2] sm:text-3xl">
            Want Built by ATECH to Implement This for Your Business?
          </h3>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#FAF7F2]/75">
            From high-converting bakery &amp; SME websites to custom recipe ERPs
            and remote back-office paperwork support — message our team today.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#E5BC41] px-6 py-3 text-xs font-extrabold text-[#0C0D10] hover:bg-[#F4D05C]"
            >
              Explore Packages &amp; Pricing
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={ATECH_BRAND.contact.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#15171D] px-6 py-3 text-xs font-bold text-[#FAF7F2] hover:border-[#E5BC41] hover:text-[#E5BC41]"
            >
              <InstagramIcon className="h-4 w-4 text-[#E5BC41]" />
              DM Team on Instagram
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
