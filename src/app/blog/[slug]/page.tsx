import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ATECH_BRAND } from "@/data/atech";
import {
  ALL_BLOG_SUMMARIES,
  getBlogBySlug,
  getRelatedSummaries,
} from "@/data/blogs";
import { AtechLogo } from "@/components/AtechLogo";
import { InstagramIcon } from "@/components/Icons";

export function generateStaticParams() {
  return ALL_BLOG_SUMMARIES.map((art) => ({ slug: art.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    return { title: "Guide Not Found | Built by ATECH" };
  }

  return {
    title: `${article.title} | Built by ATECH`,
    description: article.excerpt,
    keywords: [
      article.keyword,
      article.pillarName,
      `${article.region} bakery SME guide`,
      "Built by ATECH",
    ],
    alternates: {
      canonical: `/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${ATECH_BRAND.siteUrl}/blog/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: ["Built by ATECH Operations & Engineering Team"],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const related = getRelatedSummaries(article.relatedSlugs);
  const articleUrl = `${ATECH_BRAND.siteUrl}/blog/${article.slug}`;

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: articleUrl,
    keywords: article.keyword,
    author: {
      "@type": "Organization",
      name: "Built by ATECH Operations & Engineering Team",
      url: ATECH_BRAND.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: ATECH_BRAND.brandMark,
      url: ATECH_BRAND.siteUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: ATECH_BRAND.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Growth Guides",
        item: `${ATECH_BRAND.siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0C0D10]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0C0D10]/95 text-[#FAF7F2] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Built by ATECH Home">
            <AtechLogo size="sm" showSub />
          </Link>
          <div className="flex items-center gap-2.5">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#15171D] px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] hover:border-[#E5BC41] hover:text-[#E5BC41]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All 300 Guides
            </Link>
            <a
              href={ATECH_BRAND.contact.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E5BC41] px-4 py-2 text-xs font-extrabold text-[#0C0D10] hover:bg-[#F4D05C]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              DM Team
            </a>
          </div>
        </div>
      </header>

      {/* Dark Editorial Article Hero */}
      <div className="border-b border-white/10 bg-[#0C0D10] py-12 text-[#FAF7F2] sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#FAF7F2]/60"
          >
            <Link href="/" className="hover:text-[#E5BC41]">
              Built by ATECH
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#E5BC41]">
              Growth Guides
            </Link>
            <span>/</span>
            <span className="text-[#E5BC41]">{article.pillarName}</span>
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#E5BC41]/15 px-3 py-1 text-[11px] font-bold tracking-wider text-[#E5BC41] uppercase">
              {article.pillarBadge}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#15171D] px-3 py-1 text-[11px] font-semibold text-[#FAF7F2]/80">
              <Globe2 className="h-3 w-3 text-[#E5BC41]" />
              {article.region}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#15171D] px-3 py-1 text-[11px] font-semibold text-[#FAF7F2]/80">
              <Clock className="h-3 w-3 text-[#E5BC41]" />
              {article.readMinutes} min read
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#FAF7F2] sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#FAF7F2]/70">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#FAF7F2]">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Reviewed by Built by ATECH Operations &amp; Engineering Team
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#E5BC41]" />
              Updated {article.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-[#E5BC41]" />
              Source Insights: {article.pillar.redditSource}
            </span>
          </div>
        </div>
      </div>

      {/* Article Body */}
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Executive Key Takeaway */}
        <div className="rounded-3xl border border-[#0C0D10]/12 bg-white p-6 shadow-sm sm:p-7">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.14em] text-[#9A7410] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Executive Key Takeaway
          </p>
          <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#0C0D10]/85 sm:text-base">
            {article.keyTakeaway}
          </p>
        </div>

        {/* Reddit Operator Context */}
        <div className="mt-6 rounded-3xl border border-emerald-700/20 bg-emerald-50/70 p-6">
          <p className="text-xs font-extrabold tracking-[0.14em] text-emerald-800 uppercase">
            What Real Operators Report on {article.pillar.redditSource}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#0C0D10]/85">
            {article.redditInsight}
          </p>
        </div>

        {/* Core E-E-A-T Sections */}
        <div className="mt-10 space-y-9">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-serif text-2xl font-bold text-[#0C0D10] sm:text-3xl">
                {sec.heading}
              </h2>
              <div className="mt-3.5 space-y-4 text-sm leading-relaxed text-[#0C0D10]/80 sm:text-base">
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Real Numbers / Benchmark Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#0C0D10]/12 bg-white shadow-sm">
          <div className="bg-[#0C0D10] px-6 py-4 text-[#FAF7F2]">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
              Operational Impact Benchmark
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold">
              Before vs. After Implementing This Playbook
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#0C0D10]/10 bg-[#FAF7F2]">
                  <th className="px-6 py-3.5 font-bold text-[#0C0D10]/70">
                    Business Metric
                  </th>
                  <th className="px-6 py-3.5 font-bold text-rose-700">
                    Without a Clean System
                  </th>
                  <th className="bg-emerald-50/70 px-6 py-3.5 font-extrabold text-emerald-900">
                    With Built by ATECH
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0C0D10]/10">
                {article.pillar.benchmarkRows.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-6 py-3.5 font-bold text-[#0C0D10]">
                      {row.metric}
                    </td>
                    <td className="px-6 py-3.5 text-[#0C0D10]/70">
                      {row.withoutSystem}
                    </td>
                    <td className="bg-emerald-50/40 px-6 py-3.5 font-bold text-[#0C0D10]">
                      {row.withAtech}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5-Step Actionable Checklist */}
        <div className="mt-10 rounded-3xl border border-[#0C0D10]/12 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-[#0C0D10]">
            5-Step Implementation Checklist for Your Business
          </h2>
          <ol className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#0C0D10]/85">
            {article.checklist.map((step, idx) => (
              <li key={step} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0C0D10] text-xs font-extrabold text-[#E5BC41]">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Topic FAQs */}
        <div className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-[#0C0D10]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-[#0C0D10]/12 bg-white p-5"
              >
                <h3 className="flex items-start gap-2 text-sm font-bold text-[#0C0D10] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-2 pl-6 text-xs leading-relaxed text-[#0C0D10]/75 sm:text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contextual Built by ATECH CTA */}
        <div className="mt-12 rounded-3xl border border-[#E5BC41]/45 bg-[#0C0D10] p-7 text-[#FAF7F2] shadow-xl sm:p-9">
          <p className="text-xs font-bold tracking-[0.16em] text-[#E5BC41] uppercase">
            Built by ATECH · Websites · Custom ERP · Remote Back-Office
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">
            {article.pillar.serviceCtaTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/75">
            {article.pillar.serviceCtaCopy}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={ATECH_BRAND.contact.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#E5BC41] px-6 py-3 text-xs font-extrabold text-[#0C0D10] hover:bg-[#F4D05C]"
            >
              <InstagramIcon className="h-4 w-4" />
              DM Our Team on Instagram
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#15171D] px-6 py-3 text-xs font-bold text-[#FAF7F2] hover:border-[#E5BC41] hover:text-[#E5BC41]"
            >
              See Live Work &amp; Pricing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Related Guides */}
        {related.length > 0 && (
          <div className="mt-14 border-t border-[#0C0D10]/10 pt-10">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-bold text-[#0C0D10]">
                Related {article.pillarName} Guides
              </h2>
              <Link
                href="/blog"
                className="text-xs font-bold text-[#9A7410] hover:underline"
              >
                Browse all 300 →
              </Link>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#0C0D10]/12 bg-white p-5 transition hover:border-[#E5BC41]"
                >
                  <div>
                    <span className="text-[10px] font-bold tracking-wider text-[#9A7410] uppercase">
                      {rel.region} · {rel.readMinutes} min
                    </span>
                    <h3 className="mt-2 font-serif text-base font-bold leading-snug text-[#0C0D10] group-hover:text-[#9A7410]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0C0D10]">
                    Read Guide
                    <ArrowRight className="h-3.5 w-3.5 text-[#9A7410]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
