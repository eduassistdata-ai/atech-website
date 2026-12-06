export type CurrencyCode = "USD" | "GBP" | "AUD" | "NZD";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  region: string;
  flag: string;
  rate: number;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: "USD", symbol: "$", label: "USD", region: "United States", flag: "US", rate: 1 },
  { code: "GBP", symbol: "£", label: "GBP", region: "United Kingdom", flag: "UK", rate: 0.79 },
  { code: "AUD", symbol: "A$", label: "AUD", region: "Australia", flag: "AU", rate: 1.52 },
  { code: "NZD", symbol: "NZ$", label: "NZD", region: "New Zealand", flag: "NZ", rate: 1.66 },
];

export function formatMoney(usdAmount: number, currency: CurrencyConfig): string {
  const raw = usdAmount * currency.rate;
  const rounded = raw >= 100 ? Math.round(raw / 5) * 5 : Math.round(raw);
  return `${currency.symbol}${rounded.toLocaleString("en-US")}`;
}

export const ATECH_BRAND = {
  name: "ATECH",
  fullName: "ATECH Digital Studio",
  tagline: "Done-For-You Websites, Local SEO & GEO for Bakeries & Local SMEs",
  description:
    "ATECH builds high-converting websites with Local SEO and AI Search (GEO) for bakeries, cafés, restaurants, and small-to-medium businesses across the USA, UK, Australia, New Zealand, and beyond. We handle your digital world for you.",
  siteUrl: "https://atech-website.vercel.app",
  contact: {
    leadName: "Ahtesham",
    instagramHandle: "@ahtesham5_",
    instagramProfileUrl:
      "https://www.instagram.com/ahtesham5_?utm_source=qr&evlk=MWFub2EyNXQ5N2wyNQ==",
    instagramDmUrl: "https://ig.me/m/ahtesham5_",
    responseSla: "Typically replies within a few hours • Edits done in 24–48h",
  },
  regions: [
    { code: "US", name: "United States", cities: "New York, Texas, California & nationwide" },
    { code: "UK", name: "United Kingdom", cities: "London, Manchester, Birmingham & UK-wide" },
    { code: "AU", name: "Australia", cities: "Sydney, Melbourne, Brisbane & nationwide" },
    { code: "NZ", name: "New Zealand", cities: "Auckland, Wellington, Christchurch & more" },
    { code: "CA", name: "Canada & Ireland", cities: "Toronto, Vancouver, Dublin & similar markets" },
  ],
} as const;

export interface WorkSample {
  id: string;
  name: string;
  niche: string;
  location: string;
  countryCode: string;
  liveUrl: string;
  heroImage: string;
  secondaryImage: string;
  logoImage: string;
  summary: string;
  impactBadges: string[];
  deliverables: string[];
  accentColor: string;
}

export const WORK_SAMPLES: WorkSample[] = [
  {
    id: "moes-doughs",
    name: "Moe's Doughs Donut Shop",
    niche: "100% Halal Artisan Donut & Bakery",
    location: "Greenpoint, Brooklyn, NY",
    countryCode: "USA",
    liveUrl: "https://moesdoughs.vercel.app",
    heroImage: "/images/work/moesdoughs-hero.jpg",
    secondaryImage: "/images/work/moesdoughs-spread.jpg",
    logoImage: "/images/work/moesdoughs-logo.png",
    summary:
      "Full digital flagship for Brooklyn's iconic halal donut bakery — featuring a 55+ item visual menu, interactive Build-Your-Own Dozen Box Builder, weekend drop showcase, office catering workflow, and Local SEO + AI Search (GEO) architecture.",
    impactBadges: [
      "55+ Menu Items",
      "Custom Box Builder",
      "NYC Local SEO + GEO",
      "Zero-Fee Direct Pickup",
    ],
    deliverables: [
      "Bespoke brand-matched bakery design & mobile-first ordering flow",
      "Interactive Build-Your-Own Dozen Box & office catering quote funnel",
      "Greenpoint & NYC Halal Donuts local landing pages + llms.txt GEO setup",
      "Google Reviews social proof, Weekend Drop highlights & lightning-fast UX",
    ],
    accentColor: "#E5BC41",
  },
  {
    id: "on-the-dough",
    name: "On The Dough",
    niche: "Lebanese Bakery, Manoush & Gourmet Pizza",
    location: "Chipping Norton, Sydney NSW",
    countryCode: "Australia",
    liveUrl: "https://onthedough.vercel.app",
    heroImage: "/images/work/onthedough-hero.jpg",
    secondaryImage: "/images/work/onthedough-spread.jpg",
    logoImage: "/images/work/onthedough-logo.jpg",
    summary:
      "Editorial-grade bakery & pizza storefront built to convert local foot traffic, tradies, families, and corporate catering teams — with 0% commission direct Instagram DM ordering, a custom pizza builder, and 20 Local SEO/GEO food guides.",
    impactBadges: [
      "20 SEO/GEO Guides",
      "Direct DM Ordering",
      "Catering Calculator",
      "4.7★ Google Proof",
    ],
    deliverables: [
      "HD photography showcase with interactive Custom Pizza & Catering builders",
      "Direct Instagram DM + click-to-call ordering (saving 25–35% app fees)",
      "20 hyper-local South-West Sydney E-E-A-T SEO/GEO guides & JSON-LD schema",
      "llms.txt AI search optimization so ChatGPT & Gemini recommend the shop",
    ],
    accentColor: "#E5BC41",
  },
];

export const INDUSTRIES = [
  {
    title: "Bakeries & Patisseries",
    description:
      "Donut shops, sourdough bakeries, cake studios, Lebanese manoush & pastry shops built for mouth-watering conversions.",
    tag: "Core Specialty",
  },
  {
    title: "Cafés & Coffee Roasters",
    description:
      "Fast mobile menus, pre-order pickup links, seasonal specials, and 'best coffee near me' Google Maps dominance.",
    tag: "High Repeat Traffic",
  },
  {
    title: "Pizzerias & Takeaways",
    description:
      "Custom builders, catering packages, and direct ordering funnels that keep 100% of your profit instead of paying delivery apps.",
    tag: "Zero-Commission",
  },
  {
    title: "Restaurants & Catering",
    description:
      "Corporate lunch spreads, party inquiry forms, table reservations, and clear dietary/halal/allergen trust signals.",
    tag: "High-Ticket Orders",
  },
  {
    title: "Clinics, Salons & Wellness",
    description:
      "Appointment inquiries, service menus, practitioner credibility, and suburb-targeted SEO for steady weekly bookings.",
    tag: "Local Service SME",
  },
  {
    title: "Trades, Retail & Local SMEs",
    description:
      "From local trades to boutiques and family businesses — a credible modern storefront that turns searchers into paying clients.",
    tag: "All Local SMEs",
  },
];

export const BEFORE_AFTER = {
  before: [
    "Relying only on an Instagram grid or an outdated, slow website that loses mobile visitors in 3 seconds.",
    "Giving away 25%–35% of every order to third-party delivery apps with zero control over customer relationships.",
    "Invisible when nearby customers ask Google Maps, ChatGPT, or Gemini for the best local bakery or business.",
    "Stuck wasting your own nights trying to update menus, prices, holiday hours, or broken plugins.",
  ],
  after: [
    "A bespoke, ultra-fast mobile-first website designed around your brand, real photos, and highest-margin offers.",
    "Direct zero-commission ordering, catering quotes, click-to-call, and instant DM/form inquiries straight to you.",
    "Engineered from day one with Local SEO + AI Search (GEO) so both Google and AI assistants recommend your shop.",
    "100% hands-free ongoing care: DM @ahtesham5_ or submit our form anytime to add, edit, or remove anything.",
  ],
};

export const SEO_GEO_PILLARS = [
  {
    badge: "LOCAL SEO",
    title: "Rank Across Your City & Suburbs on Google",
    summary:
      "We structure every heading, suburb keyword, Google Maps link, and Schema.org markup so hungry locals and ready-to-buy SME customers find you ahead of bigger chains.",
    points: [
      "Structured LocalBusiness, Bakery, Restaurant & FAQ JSON-LD schema",
      "Suburb & neighborhood landing architecture targeting high-intent 'near me' searches",
      "Sub-second load times & Core Web Vitals optimization for mobile shoppers",
      "Local authority content & food/service journals that build lasting organic traffic",
    ],
  },
  {
    badge: "AI SEARCH (GEO)",
    title: "Get Recommended by ChatGPT, Gemini & Perplexity",
    summary:
      "Customers don't just Google anymore — they ask AI assistants where to order, cater, or hire locally. We build Generative Engine Optimization (GEO) directly into your site.",
    points: [
      "Dedicated llms.txt & clean machine-readable business/menu knowledge files",
      "Entity-verified hours, location, dietary/service facts & clear pricing structure",
      "Direct Q&A formatting engineered for Google AI Overviews & voice search",
      "Consistent brand citations aligned with your Google Business Profile & socials",
    ],
  },
  {
    badge: "CONVERSION & CARE",
    title: "Turn Visitors Into Real Orders & Inquiries",
    summary:
      "Traffic means nothing without sales. We engineer every button, showcase card, and inquiry flow to convert — then keep improving it month after month.",
    points: [
      "Sticky mobile CTAs for instant calling, directions, ordering, or DM inquiries",
      "Interactive quote, catering, or custom product builders tailored to your margins",
      "Review & social proof integration that builds instant trust in under 5 seconds",
      "Fast 24–48h team edits so your site stays fresh for every season & promotion",
    ],
  },
];

export interface BuildPlan {
  id: string;
  name: string;
  badge?: string;
  usdPrice: number;
  suffix?: string;
  subtitle: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export const ONE_TIME_PLANS: BuildPlan[] = [
  {
    id: "starter-launch",
    name: "Starter Storefront",
    usdPrice: 499,
    subtitle: "Ideal for bakeries, cafés & local SMEs launching a sharp, high-trust website fast.",
    features: [
      "Custom mobile-first website tailored to your brand",
      "Full menu / services showcase with HD photography layout",
      "Direct Instagram DM, click-to-call & inquiry form funnel",
      "Google Maps, opening hours & verified review section",
      "Core Local SEO setup (sitemap, metadata & schema)",
      "Fast launch in 5–7 business days",
    ],
    ctaLabel: "Choose Starter Launch",
  },
  {
    id: "growth-geo-pro",
    name: "Growth & GEO Pro",
    badge: "Most Popular for SMEs",
    usdPrice: 999,
    popular: true,
    subtitle: "Our complete bakery & SME growth system — built like Moe's Doughs & On The Dough.",
    features: [
      "Multi-section or multi-page custom website architecture",
      "Interactive Order, Custom Builder, or Catering Quote flow",
      "Full Local SEO + AI Search (GEO) with llms.txt & JSON-LD",
      "Suburb/neighborhood targeting pages for Google & AI search",
      "Zero-commission direct ordering & lead capture setup",
      "Custom domain connection, SSL & speed optimization",
    ],
    ctaLabel: "Choose Growth & GEO Pro",
  },
  {
    id: "sme-digital-suite",
    name: "Complete SME Suite",
    usdPrice: 1750,
    suffix: "+",
    subtitle: "For established shops, multi-location brands & SMEs wanting full local authority.",
    features: [
      "Everything in Growth & GEO Pro",
      "10–20 E-E-A-T Local SEO & GEO authority blog/guide articles",
      "Bespoke calculators, booking workflows, or admin order views",
      "Conversion tracking & analytics dashboard setup",
      "Priority build schedule & dedicated launch strategy session",
      "Tailored integrations (email, webhooks, POS/order links)",
    ],
    ctaLabel: "Request Custom Quote",
  },
];

export interface MonthlyPlan {
  id: string;
  name: string;
  badge?: string;
  usdMonthly: number;
  recommended?: boolean;
  subtitle: string;
  features: string[];
}

export const MONTHLY_PLANS: MonthlyPlan[] = [
  {
    id: "essential-care",
    name: "Essential Care",
    usdMonthly: 79,
    subtitle: "Hands-free hosting, security & quick edits so you never touch a line of code.",
    features: [
      "Managed high-speed global hosting, SSL & 99.9% uptime monitoring",
      "Unlimited small updates: add or remove menu items, prices, photos & hours",
      "Direct DM (@ahtesham5_) & form request access — 24–48h turnaround",
      "Monthly performance, mobile responsiveness & link health checks",
      "No lock-in contract — cancel or pause anytime",
    ],
  },
  {
    id: "growth-care-geo",
    name: "Growth Care + SEO & GEO",
    badge: "Best ROI",
    usdMonthly: 149,
    recommended: true,
    subtitle: "We actively grow your Google & AI search visibility while handling every site update.",
    features: [
      "Everything in Essential Care with priority 24h edit turnaround",
      "Monthly Local SEO & GEO (AI Search) tuning & keyword expansion",
      "Seasonal promo banners, holiday menus & catering campaign sections",
      "Fresh monthly local SEO/GEO content updates to outrank competitors",
      "Quarterly conversion review & direct growth recommendations from our team",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Check Your DM or Tell Us Your Vision",
    description:
      "If we sent you a custom preview site, tell us what to add, change, or remove. Starting fresh? Share your business name, socials, and goals.",
  },
  {
    step: "02",
    title: "We Customize & Engineer Everything",
    description:
      "Our team builds your brand-matched design, menu or service showcase, direct ordering/lead forms, and Local SEO + GEO foundation.",
  },
  {
    step: "03",
    title: "Preview, Refine & Go Live Fast",
    description:
      "You review every detail on phone and desktop. Once you love it, we connect your domain, SSL, and Google/AI indexing in days — not months.",
  },
  {
    step: "04",
    title: "We Handle Your World Ongoing",
    description:
      "New seasonal item, price tweak, holiday hours, or a fresh promo? Just DM @ahtesham5_ or submit our form — our team handles it for you.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Ahtesham",
    role: "Founder & Client Partner",
    badge: "Direct Contact • @ahtesham5_",
    bio: "Your direct line to ATECH. Ahtesham works one-on-one with bakery and SME owners across the US, UK, Australia, and New Zealand to scope previews, handle rapid edits, and drive real local growth.",
    highlight: "Talk directly to the builder — never a slow agency ticket queue.",
  },
  {
    name: "Design & Web Engineering Pod",
    role: "UI/UX & Full-Stack Builders",
    badge: "Next.js • Mobile-First",
    bio: "Specialists in editorial food & local business storefronts, interactive custom builders, zero-commission ordering flows, and sub-second mobile performance.",
    highlight: "Crafted to look bespoke to your shop — never a generic template.",
  },
  {
    name: "Local SEO, GEO & Care Pod",
    role: "Search Growth & Ongoing Support",
    badge: "Google + ChatGPT/AI Ready",
    bio: "Focused on getting local businesses discovered on Google Maps, organic search, and AI assistants while executing your ongoing menu, pricing, and seasonal updates within 24–48 hours.",
    highlight: "You run the shop — we handle every update and search signal.",
  },
];

export const FAQS = [
  {
    q: "I received a DM with a preview website for my business — what should I do next?",
    a: "Reply directly to Ahtesham's DM on Instagram (@ahtesham5_) or use the quick form on this page to tell us anything you want added, edited, or removed (menu items, prices, photos, hours, colors, or wording). We'll update the preview fast so you can see the exact finished result before going live.",
  },
  {
    q: "How does your payment model work (one-time cost + monthly subscription)?",
    a: "It's transparent and simple: you pay a one-time build fee to design, engineer, and launch your complete website, paired with an optional monthly care subscription that covers high-speed hosting, security, unlimited small updates (add/remove items anytime), and ongoing Local SEO & GEO growth. We accept international payments cleanly in USD, GBP, AUD, and NZD.",
  },
  {
    q: "Do you only build bakery websites, or other SMEs too?",
    a: "Bakeries, donut shops, pizzerias, and cafés are our flagship specialty — as shown in Moe's Doughs (Brooklyn, NY) and On The Dough (Sydney, AU) — and we apply the exact same high-converting local growth system to restaurants, caterers, salons, clinics, trades, retail shops, and local SMEs.",
  },
  {
    q: "What is GEO (Generative Engine Optimization) and why does my local business need it?",
    a: "Traditional SEO helps you rank on Google. GEO optimizes your site's structured data, schema, and llms.txt files so AI assistants like ChatGPT, Google Gemini, and Perplexity understand your exact menu, services, hours, and location — and recommend your business when nearby customers ask AI where to go.",
  },
  {
    q: "Do I own my domain and website content, and am I locked into a contract?",
    a: "You always retain 100% ownership of your domain name, brand, photography, and business content. Our monthly care subscriptions are completely month-to-month with no long-term lock-in — you stay because we genuinely save you time and bring in customers.",
  },
  {
    q: "Which countries do you work with, and how do time zones work?",
    a: "We serve small and medium businesses across the USA, UK, Australia, New Zealand, Canada, Ireland, and similar markets. Our direct-DM + form workflow is designed for busy owners across all time zones — drop a quick message whenever you finish service, and our team turns edits around within 24–48 hours.",
  },
];
