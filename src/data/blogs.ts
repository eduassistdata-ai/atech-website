import { BLOG_PILLARS, BlogPillar } from "./blog-pillars";
import { BLOG_SEEDS, BlogRegion } from "./blog-seeds";

export interface BlogSummary {
  slug: string;
  title: string;
  excerpt: string;
  keyword: string;
  pillarId: string;
  pillarName: string;
  pillarBadge: string;
  region: BlogRegion;
  readMinutes: number;
  publishedAt: string;
}

export interface BlogArticle extends BlogSummary {
  pillar: BlogPillar;
  keyTakeaway: string;
  redditInsight: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  checklist: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  relatedSlugs: string[];
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatPublishDate(index: number): string {
  // Spread clean publish dates smoothly across recent weeks for realistic editorial chronology
  const base = new Date("2026-12-06T00:00:00Z");
  const daysBack = Math.floor(index / 4);
  base.setUTCDate(base.getUTCDate() - daysBack);
  return base.toISOString().slice(0, 10);
}

const PILLAR_MAP = new Map<string, BlogPillar>(
  BLOG_PILLARS.map((p) => [p.id, p])
);

const REGION_CONTEXT: Record<BlogRegion, string> = {
  "Global SME":
    "Australia, the United States, the United Kingdom, New Zealand, and Canada",
  Australia:
    "Sydney, Melbourne, Brisbane, Perth, and local Australian suburbs (with AUD & Xero/BAS workflows)",
  USA: "New York, Texas, California, Florida, and US neighborhoods (with USD & QuickBooks workflows)",
  UK: "London, Manchester, Birmingham, and UK high streets (with GBP, Xero/MTD & allergen clarity)",
  "New Zealand":
    "Auckland, Wellington, Christchurch, and regional New Zealand towns (with NZD & Xero/GST workflows)",
};

export const ALL_BLOG_SUMMARIES: BlogSummary[] = BLOG_SEEDS.map((seed, idx) => {
  const pillar = PILLAR_MAP.get(seed.pillarId) ?? BLOG_PILLARS[0];
  const slug = slugify(seed.title);
  const excerpt = `Practical E-E-A-T guide for local bakeries & SMEs on ${seed.angle} — grounded in real operator insights from ${pillar.redditSource} and tailored for ${REGION_CONTEXT[seed.region]}.`;

  return {
    slug,
    title: seed.title,
    excerpt,
    keyword: seed.keyword,
    pillarId: pillar.id,
    pillarName: pillar.name,
    pillarBadge: pillar.badge,
    region: seed.region,
    readMinutes: seed.readMinutes,
    publishedAt: formatPublishDate(idx),
  };
});

const SUMMARY_BY_SLUG = new Map<string, { summary: BlogSummary; index: number }>(
  ALL_BLOG_SUMMARIES.map((summary, index) => [summary.slug, { summary, index }])
);

export function getBlogBySlug(slug: string): BlogArticle | null {
  const entry = SUMMARY_BY_SLUG.get(slug);
  if (!entry) return null;

  const { summary, index } = entry;
  const seed = BLOG_SEEDS[index];
  const pillar = PILLAR_MAP.get(summary.pillarId) ?? BLOG_PILLARS[0];
  const regionDetail = REGION_CONTEXT[summary.region];

  // Pick 3 related guides from the same pillar (wrap around cleanly)
  const samePillar = ALL_BLOG_SUMMARIES.filter(
    (b) => b.pillarId === summary.pillarId && b.slug !== summary.slug
  );
  const offset = index % Math.max(1, samePillar.length - 3);
  const relatedSlugs = samePillar.slice(offset, offset + 3).map((b) => b.slug);

  const keyTakeaway = `For local bakeries, cafés, and SMEs operating in ${regionDetail}, fixing ${seed.angle} is one of the highest-ROI levers available. Rather than patching together slow templates or losing late-night hours to manual admin, pairing clean systems with hands-free support protects margins and brings steady local customers.`;

  const redditInsight = `Across operator communities like ${pillar.redditSource}, small business owners repeatedly report hitting the exact same wall with ${seed.angle}. Owners put in 12–16 hour days serving customers, only to lose profit to third-party fees, broken spreadsheets, invisible Google listings, or midnight paperwork. The businesses that break through simplify their digital workflow and delegate the repetitive maintenance.`;

  const sections = [
    {
      heading: `Why ${seed.title.split(":")[0]} Matters Right Now`,
      paragraphs: [
        `Local buyers in ${regionDetail} make snap decisions on their phones. When they search for "${seed.keyword}" or ask an AI assistant for the best nearby option, they expect instant clarity: real photos, transparent pricing, accurate opening hours, and a frictionless way to order, book, or request a quote.`,
        `When a bakery or local SME neglects ${seed.angle}, high-intent shoppers bounce within seconds to a nearby chain or a third-party delivery app taking 25%–35% of the margin. Fixing this foundation does not require a massive corporate budget — it requires focusing on the exact operational levers that drive daily revenue.`,
      ],
    },
    {
      heading: `Real-World Bottlenecks Operators Report on ${pillar.redditSource}`,
      paragraphs: [
        `In real discussions among bakers, café founders, and local SME operators on ${pillar.redditSource}, three failure patterns show up every week: over-complicated software that nobody has time to update, manual DM/text ping-pong that leads to costly mistakes, and disconnected tools that leave owners working until midnight.`,
        `Solving ${seed.angle} means designing around how a busy shop actually runs at 6:30 AM — not how a Silicon Valley software demo imagines it. Every workflow should take seconds to use, stay accurate without constant owner babysitting, and protect net profit on every single order.`,
      ],
    },
    {
      heading: `The Built by ATECH Playbook for ${summary.pillarName}`,
      paragraphs: [
        `Whether we are building a fast mobile storefront (like Moe's Doughs in Brooklyn or On The Dough in Sydney), engineering a lightweight custom SME ERP for recipe costing and daily bake sheets, or providing a remote back-office team to handle supplier invoices and admin, we apply the same principle: you focus on your craft and customers — our team handles the rest.`,
        `Start by auditing your current setup against the benchmark table and 5-step action checklist below. Even implementing the first two steps typically produces measurable improvements in direct inquiries, saved owner hours, and local search visibility within 30 days.`,
      ],
    },
  ];

  const faqs = [
    {
      q: `How quickly can a small bakery or SME implement ${seed.angle}?`,
      a: `Most local businesses can launch a clean, tailored setup in 5–10 business days without pausing daily operations. With Built by ATECH, you only share your basics (menu/services, social or Google link, and goals) and our team handles the technical setup and ongoing updates.`,
    },
    {
      q: `Does this approach work for businesses in ${regionDetail}?`,
      a: `Yes. Everything in this guide is specifically designed around local customer behavior, currency expectations, Google Maps ranking signals, and accounting/operations workflows across ${regionDetail}.`,
    },
    {
      q: `What if I don't have time to manage website updates, SEO, or back-office paperwork myself?`,
      a: `That is exactly why Built by ATECH pairs custom websites and lightweight SME ERPs with ongoing monthly care and optional remote back-office support. You message our team whenever you need to add, edit, or remove anything — typically completed within 24–48 hours.`,
    },
  ];

  return {
    ...summary,
    pillar,
    keyTakeaway,
    redditInsight,
    sections,
    checklist: pillar.coreChecklist,
    faqs,
    relatedSlugs,
  };
}

export function getRelatedSummaries(slugs: string[]): BlogSummary[] {
  return slugs
    .map((s) => SUMMARY_BY_SLUG.get(s)?.summary)
    .filter((item): item is BlogSummary => Boolean(item));
}
