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
  brandMark: "Built by ATECH",
  fullName: "Built by ATECH — Bakery & SME Web Studio",
  tagline: "Done-For-You Websites, Google SEO & AI Search (GEO) for Bakeries & Local SMEs",
  description:
    "Built by ATECH designs, develops, and manages high-converting websites with Google Local SEO and AI Search (GEO) for bakeries, cafés, restaurants, and small-to-medium businesses — whether upgrading an existing shop or building your very first website from scratch across the USA, UK, Australia, New Zealand, and Canada.",
  siteUrl: "https://builtbyatech.vercel.app",
  contact: {
    leadName: "Ahtesham",
    teamLabel: "Built by ATECH Team",
    instagramHandle: "@ahtesham5_",
    instagramDmUrl: "https://ig.me/m/ahtesham5_",
    instagramProfileUrl:
      "https://www.instagram.com/ahtesham5_?utm_source=qr&evlk=MWFub2EyNXQ5N2wyNQ==",
    responseSla: "Fast daily DM replies • Website edits delivered in 24–48h",
  },
  regions: [
    { code: "AU", name: "Australia", cities: "Sydney, Melbourne, Brisbane, Perth & local suburbs" },
    { code: "US", name: "United States", cities: "New York, Texas, California, Florida & nationwide" },
    { code: "UK", name: "United Kingdom", cities: "London, Manchester, Birmingham & UK high streets" },
    { code: "NZ", name: "New Zealand", cities: "Auckland, Wellington, Christchurch & nationwide" },
    { code: "CA", name: "Canada & Ireland", cities: "Toronto, Vancouver, Dublin & similar markets" },
  ],
  paymentMethods: [
    "Visa & Mastercard (Stripe)",
    "Wise / Local Bank Transfer (AUD, USD, GBP, NZD)",
    "PayPal Business Invoicing",
    "Simple Itemized SME Receipts",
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
      "Full digital flagship for Brooklyn's iconic halal donut bakery — featuring a 55+ item visual menu, interactive Build-Your-Own Dozen Box Builder, weekend drop showcase, office catering workflow, and Google Local SEO + AI Search (GEO) architecture.",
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

export interface SmeBlueprint {
  id: string;
  label: string;
  industryOption: string;
  headline: string;
  perfectFor: string;
  launchTime: string;
  mustHaveFeatures: string[];
  googleKeywords: string[];
  conversionGoal: string;
}

export const SME_BLUEPRINTS: SmeBlueprint[] = [
  {
    id: "bakery",
    label: "Bakery & Pastry Shop",
    industryOption: "Bakery / Donut / Pastry Shop",
    headline: "Built to Sell Daily Bakes, Custom Boxes & Event Catering",
    perfectFor:
      "Bakeries, donut shops, sourdough studios, cake makers & Lebanese manoush shops launching their first real website.",
    launchTime: "5–7 business days",
    mustHaveFeatures: [
      "Appetizing HD visual menu organized by fresh bakes, specials & dietary tags (Halal, Vegan, GF)",
      "Direct zero-commission pre-order & custom box/cake inquiry via Instagram DM, WhatsApp, or phone",
      "Corporate morning-tea & party catering packages with instant guest-count quoting",
      "7-day opening hours, free parking info, Google Maps directions & live 5-star reviews",
    ],
    googleKeywords: [
      "bakery near me open early",
      "fresh sourdough & pastries [suburb]",
      "halal bakery & donuts [city]",
      "birthday cake & office catering [suburb]",
    ],
    conversionGoal: "Turn Instagram followers & Google Maps searchers into daily pickup & catering orders.",
  },
  {
    id: "cafe",
    label: "Café & Coffee Shop",
    industryOption: "Café / Coffee Shop",
    headline: "Capture Morning Commuters, Brunch Crowds & Local Regulars",
    perfectFor:
      "Independent cafés, espresso bars, matcha bars & brunch spots currently relying only on Instagram or Google Maps.",
    launchTime: "5–7 business days",
    mustHaveFeatures: [
      "Instant mobile breakfast, coffee & seasonal specials menu (readable in 2 seconds — no clunky PDFs)",
      "One-tap call, table reservation / group brunch booking & pickup ordering link",
      "Vibe-matched photography showcase highlighting specialty beans, seating & kid/dog-friendly amenities",
      "Google Maps + Apple Maps + AI search (GEO) profile alignment for 'best coffee near me'",
    ],
    googleKeywords: [
      "best coffee near me [suburb]",
      "brunch café open now [city]",
      "specialty espresso & pastries [suburb]",
      "café catering platters [city]",
    ],
    conversionGoal: "Win morning foot traffic and repeat local brunch & group bookings.",
  },
  {
    id: "pizzeria",
    label: "Pizzeria & Takeaway",
    industryOption: "Pizzeria / Manoush / Takeaway",
    headline: "Keep 100% of Your Order Margin — Cut Delivery App Fees",
    perfectFor:
      "Pizzerias, burger shops, kebab/grill shops & family takeaways tired of losing 28–35% per order to delivery apps.",
    launchTime: "5–7 business days",
    mustHaveFeatures: [
      "Interactive Custom Pizza / Meal Builder & family bundle deals designed for fast phone checkout",
      "Direct pickup ordering to your phone, DM, or order inbox with zero middleman commissions",
      "Late-night / weekend hours badge, delivery suburb coverage & instant click-to-call button",
      "Local SEO suburb pages targeting hungry evening searchers across your delivery radius",
    ],
    googleKeywords: [
      "best pizza delivery [suburb]",
      "halal takeaway open late [city]",
      "family pizza deals near me",
      "stone-baked pizza & wraps [suburb]",
    ],
    conversionGoal: "Shift repeat regulars off UberEats/DoorDash into high-margin direct pickup orders.",
  },
  {
    id: "restaurant",
    label: "Restaurant & Catering",
    industryOption: "Restaurant / Catering",
    headline: "Fill More Tables & Land High-Ticket Corporate & Party Catering",
    perfectFor:
      "Family restaurants, bistros & catering kitchens ready to look established online and attract bigger bookings.",
    launchTime: "7–10 business days",
    mustHaveFeatures: [
      "Editorial dining menu, chef specials & clear dietary/halal/allergen badges",
      "One-tap Table Reservation & Private Event / Corporate Catering quote calculator",
      "Verified Google reviews wall & high-resolution food/ambiance showcase",
      "Structured Restaurant & Menu JSON-LD schema for Google Search & ChatGPT recommendations",
    ],
    googleKeywords: [
      "best family restaurant [suburb]",
      "corporate lunch catering [city]",
      "private dining & event catering [suburb]",
      "authentic dinner near me [city]",
    ],
    conversionGoal: "Increase direct table bookings and $300–$2,000+ event catering inquiries.",
  },
  {
    id: "clinic-salon",
    label: "Salon, Clinic & Wellness",
    industryOption: "Salon / Clinic / Wellness",
    headline: "Look Like the #1 Trusted Local Choice Before Clients Ever Call",
    perfectFor:
      "Barbershops, beauty salons, dental/physio clinics & wellness studios needing steady weekly appointments.",
    launchTime: "5–7 business days",
    mustHaveFeatures: [
      "Clear treatment & service price list with duration, outcomes & practitioner trust bio",
      "Instant booking request form, click-to-call & Instagram/WhatsApp consultation button",
      "Before/after gallery, hygiene/certification badges & verified client testimonials",
      "Local suburb SEO targeting high-intent treatment searches in your exact postcode",
    ],
    googleKeywords: [
      "best salon / barber [suburb]",
      "trusted clinic near me [city]",
      "[treatment] specialist [suburb]",
      "book appointment near me [postcode]",
    ],
    conversionGoal: "Build instant authority and turn local Google searches into booked appointments.",
  },
  {
    id: "trades-sme",
    label: "Trades, Retail & Local SME",
    industryOption: "Trades / Local Retail / Other SME",
    headline: "A Credible First Website That Wins Local Quotes & Trust Fast",
    perfectFor:
      "Tradies, home-service pros, boutiques, gyms & family SMEs who have never built a website before.",
    launchTime: "5–7 business days",
    mustHaveFeatures: [
      "Crystal-clear service breakdown, service-area suburb list & transparent quote request form",
      "Real project/product photo gallery, license/insurance trust badges & Google review highlights",
      "Fast mobile click-to-call header so urgent local customers reach you in 1 tap",
      "Suburb-targeted Local SEO + GEO setup so locals find you on Google & AI search",
    ],
    googleKeywords: [
      "reliable [trade/service] [suburb]",
      "local [business] open near me",
      "free quote [service] [city]",
      "top-rated [SME] in [suburb]",
    ],
    conversionGoal: "Outshine competitors with a modern storefront that generates qualified local leads daily.",
  },
];

export const GOOGLE_KEYWORD_SHOWCASE = [
  { query: "best halal bakery near me", region: "USA & AU", intent: "Walk-in & Pickup" },
  { query: "sourdough & pastry shop Sydney", region: "Australia", intent: "Local Discovery" },
  { query: "corporate lunch catering Melbourne", region: "Australia", intent: "High-Ticket B2B" },
  { query: "artisan donut box delivery Brooklyn NY", region: "USA", intent: "Direct Order" },
  { query: "custom birthday cakes London", region: "UK", intent: "Custom Inquiry" },
  { query: "best brunch café open early Auckland", region: "New Zealand", intent: "Morning Foot Traffic" },
  { query: "local takeaway direct pickup near me", region: "UK & AU", intent: "0% App Fee Order" },
  { query: "trusted local plumber / clinic [suburb]", region: "All SMEs", intent: "Urgent Lead" },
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
      "Never had a website before? We build your complete first business website from scratch — tailored to your exact trade or shop.",
    tag: "Zero-to-One SME",
  },
];

export const BEFORE_AFTER = {
  before: [
    "No website at all — or an outdated, slow page that makes mobile shoppers click back to a competitor in 3 seconds.",
    "Giving away 25%–35% of every order to third-party delivery apps with zero control over customer relationships.",
    "Invisible on Google Keywords, Google Maps, ChatGPT, and Gemini when nearby customers search for what you sell.",
    "Stuck wasting your own nights trying to update menus, prices, holiday hours, or broken website plugins.",
  ],
  after: [
    "A bespoke, ultra-fast mobile-first website crafted from scratch around your brand, real photos & best-selling offers.",
    "Direct zero-commission ordering, catering quotes, click-to-call, and instant DM/form inquiries straight to you.",
    "Engineered from day one with Google Local SEO keywords + AI Search (GEO) so both Google and AI assistants recommend you.",
    "100% hands-free ongoing care: message our team or submit our quick form anytime to add, edit, or remove anything.",
  ],
};

export const SEO_GEO_PILLARS = [
  {
    badge: "GOOGLE LOCAL SEO",
    title: "Rank for High-Intent Local Google Keywords",
    summary:
      "We research and bake your exact city, suburb, and product/service Google keywords into every heading, page, Google Maps link, and Schema.org tag so nearby buyers find you first.",
    points: [
      "Targeted Google keyword architecture for 'near me', suburb & catering searches",
      "Structured LocalBusiness, Bakery, Restaurant, Service & FAQ JSON-LD schema",
      "Sub-second load speeds & Core Web Vitals engineered to outrank slow competitors",
      "Local authority guides & suburb pages that bring free organic traffic every month",
    ],
  },
  {
    badge: "AI SEARCH (GEO)",
    title: "Get Recommended by ChatGPT, Gemini & Perplexity",
    summary:
      "Customers don't just Google anymore — they ask AI assistants where to eat, order, or hire locally. We build Generative Engine Optimization (GEO) directly into your website.",
    points: [
      "Dedicated llms.txt & clean machine-readable business, menu & pricing profiles",
      "Entity-verified address, opening hours, dietary/service facts & clear offers",
      "Direct Q&A formatting engineered for Google AI Overviews & voice search",
      "Consistent brand signals aligned with your Google Business Profile & socials",
    ],
  },
  {
    badge: "CONVERSION & CARE",
    title: "Turn Clicks Into Direct Orders & Calls",
    summary:
      "Rankings mean nothing if visitors don't buy. We design every button, photo gallery, and inquiry flow to convert — then keep updating it for you month after month.",
    points: [
      "Sticky mobile CTAs for instant calling, directions, ordering, or DM inquiries",
      "Interactive quote, catering, or custom product builders tailored to your margins",
      "Google Reviews & real social proof placement that wins trust in under 5 seconds",
      "Fast 24–48h team edits so your site stays accurate for every season & special",
    ],
  },
];

export interface BuildPlan {
  id: string;
  name: string;
  badge?: string;
  bestFor: string;
  launchTime: string;
  roiNote: string;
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
    bestFor: "First-Time Websites & Solo Shops",
    launchTime: "5–7 Days",
    roiNote: "Pays for itself with your first few direct orders or local calls",
    usdPrice: 499,
    subtitle: "Perfect for bakeries, cafés & SMEs launching their very first professional website fast.",
    features: [
      "Custom mobile-first website designed from scratch for your brand",
      "Full menu or services showcase with HD photography layout",
      "Direct zero-commission order, click-to-call & inquiry form funnel",
      "Google Maps directions, opening hours & verified review section",
      "Core Google Local SEO keywords (sitemap, metadata & schema)",
      "Custom domain connection & fast global SSL hosting setup",
    ],
    ctaLabel: "Choose Starter Storefront",
  },
  {
    id: "growth-geo-pro",
    name: "Growth & GEO Pro",
    badge: "Most Popular for SMEs",
    bestFor: "Bakeries, Takeaways & Growing SMEs",
    launchTime: "7–10 Days",
    roiNote: "Built to save $1,000+/mo in app commissions & rank locally",
    usdPrice: 999,
    popular: true,
    subtitle: "Our complete bakery & SME growth system — built like Moe's Doughs & On The Dough.",
    features: [
      "Multi-section or multi-page bespoke storefront architecture",
      "Interactive Custom Builder (Box / Pizza / Meal) or Catering Quote flow",
      "Full Google Local SEO + AI Search (GEO) with llms.txt & JSON-LD",
      "Suburb & neighborhood Google keyword targeting across your city",
      "Zero-commission direct pickup, pre-order & lead capture funnel",
      "Google Reviews showcase, custom domain & sub-second Core Web Vitals",
    ],
    ctaLabel: "Choose Growth & GEO Pro",
  },
  {
    id: "sme-digital-suite",
    name: "Complete SME Suite",
    bestFor: "Established Shops & Multi-Location Brands",
    launchTime: "10–14 Days",
    roiNote: "Full city-wide Google SEO & AI Search authority engine",
    usdPrice: 1750,
    suffix: "+",
    subtitle: "For established shops, multi-location brands & SMEs wanting full local market dominance.",
    features: [
      "Everything in Growth & GEO Pro",
      "10–20 E-E-A-T Google SEO & GEO local authority articles/guides",
      "Bespoke calculators, booking workflows, or staff order views",
      "Conversion tracking & Google / Vercel analytics setup",
      "Priority build schedule & dedicated launch strategy review",
      "Tailored integrations (email alerts, webhooks, POS/order links)",
    ],
    ctaLabel: "Request Complete Suite",
  },
];

export interface OptionalFeature {
  id: string;
  name: string;
  category: string;
  usdAddon: number | null; // null = Included or Custom Quote
  tierNote: string;
  description: string;
}

export const OPTIONAL_FEATURES: OptionalFeature[] = [
  {
    id: "custom-builder",
    name: "Custom Box / Pizza / Product Builder",
    category: "Higher Order Value",
    usdAddon: 199,
    tierNote: "Included in Growth Pro+",
    description:
      "Interactive pick-your-own dozen box, custom pizza builder, or service configurator that raises average order size.",
  },
  {
    id: "catering-calculator",
    name: "Corporate & Party Catering Calculator",
    category: "High-Ticket B2B",
    usdAddon: 199,
    tierNote: "Included in Growth Pro+",
    description:
      "Instant guest-count package builder for office lunches, weddings, schools & parties ($200–$2,000+ orders).",
  },
  {
    id: "direct-ordering",
    name: "Zero-Commission Direct Ordering Flow",
    category: "Save 25–35% Fees",
    usdAddon: null,
    tierNote: "Included in All Plans",
    description:
      "Itemized pickup, pre-order & catering request funnel with zero UberEats/DoorDash middleman commissions.",
  },
  {
    id: "seo-geo-guides",
    name: "10–20 Local Google SEO & GEO Guides",
    category: "Free Organic Traffic",
    usdAddon: 349,
    tierNote: "Included in Complete Suite",
    description:
      "Hyper-local suburb articles & FAQ hubs that rank on Google Maps/Search and get cited by ChatGPT & Gemini.",
  },
  {
    id: "booking-calendar",
    name: "Table Reservations & Appointment Booking",
    category: "Hands-Free Bookings",
    usdAddon: 149,
    tierNote: "Optional Power Add-On",
    description:
      "Direct table reservation, cake consultation, or clinic/salon appointment scheduling right inside your site.",
  },
  {
    id: "multi-location",
    name: "Multi-Location or Bilingual Pages",
    category: "Expand Your Reach",
    usdAddon: 249,
    tierNote: "Optional Power Add-On",
    description:
      "Dedicated suburb store pages for multiple locations or bilingual menus tailored to your local community.",
  },
  {
    id: "google-reviews-sync",
    name: "Google Business & 5-Star Reviews Wall",
    category: "Instant Local Trust",
    usdAddon: 129,
    tierNote: "Included in Growth Pro+",
    description:
      "Curated Google Maps reviews showcase, dietary/halal/cert badges & direct Google review collection link.",
  },
  {
    id: "domain-analytics",
    name: "Domain, Business Email & Lead Analytics",
    category: "Full Brand Setup",
    usdAddon: 99,
    tierNote: "Included in Growth Pro+",
    description:
      "We connect your custom .com/.com.au domain, set up DNS/SSL, branded email routing & visitor analytics.",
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
      "Unlimited routine edits: add or remove menu items, prices, photos & hours",
      "Direct team request access — fast 24–48h edit turnaround",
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
    subtitle: "We actively grow your Google keyword & AI search visibility while handling every update.",
    features: [
      "Everything in Essential Care with priority 24h edit turnaround",
      "Monthly Google Local SEO keyword tuning & GEO (AI Search) expansion",
      "Seasonal promo banners, holiday menus & catering campaign sections",
      "Fresh monthly local SEO/GEO content updates to outrank competitors",
      "Quarterly conversion review & direct growth recommendations from our team",
    ],
  },
];

export const MONTHLY_SCOPE_CLARITY = {
  included: [
    "Adding, editing, or removing menu items, products, or service listings",
    "Updating prices, opening hours, holiday closures, or contact details",
    "Swapping photos, banners, specials & seasonal promotions",
    "Hosting, SSL security renewals, backups & uptime monitoring",
    "Ongoing Google keyword metadata & AI search (llms.txt) freshness",
  ],
  guarantees: [
    "24–48 hour typical edit turnaround via our direct team request form or your existing message thread",
    "You retain 100% ownership of your domain, photos & brand assets",
    "Zero surprise fees — major brand-new custom apps are quoted upfront before work starts",
    "Cancel or pause your monthly care plan anytime with no lock-in",
  ],
};

export const VALUE_AND_SAVINGS = [
  {
    metric: "Save 25%–35%",
    label: "On Delivery & Platform Commissions",
    title: "Keep Your Hard-Earned Margin on Direct Orders",
    description:
      "Every takeaway, custom cake, or catering order that comes directly through your website instead of UberEats or DoorDash puts hundreds to thousands of dollars back in your register each month.",
  },
  {
    metric: "Save $1,500+/mo",
    label: "Vs. Traditional Agencies & Freelancers",
    title: "Senior Engineering Without Bloated Agency Retainers",
    description:
      "Traditional agencies in Sydney, London, or New York charge $3,500–$8,000 upfront plus $400+/mo just to change a photo. Built by ATECH delivers faster custom code at transparent SME pricing.",
  },
  {
    metric: "24/7 Free Leads",
    label: "Google Local SEO + AI Search (GEO)",
    title: "Lower Your Reliance on Expensive Paid Ads",
    description:
      "Paid ads stop the second you stop paying. We engineer your Google keywords, schema markup, and llms.txt AI search data so organic local customers find you on Google & ChatGPT every single day.",
  },
  {
    metric: "10+ Hrs / Mo",
    label: "Owner Time Reclaimed",
    title: "Zero Late-Night Wrestling With Website Builders",
    description:
      "After a 12-hour shift baking, cooking, or serving clients, you shouldn't be debugging plugins or resizing menu photos. Send one quick message to our team and we handle it within 24–48 hours.",
  },
];

export const AGENCY_COMPARISON = [
  {
    feature: "Custom Brand Design & Speed (<1s Load)",
    atech: "Hand-coded Next.js tailored to your shop",
    diy: "Slow generic drag-and-drop template",
    agency: "Custom, but takes 8–12 weeks",
  },
  {
    feature: "Google Local SEO + AI Search (GEO / llms.txt)",
    atech: "Built-in from day one",
    diy: "Mostly missing or DIY guesswork",
    agency: "Sold as an expensive extra retainer",
  },
  {
    feature: "Zero-Commission Direct Orders & Quotes",
    atech: "Included (DM, phone, custom builders)",
    diy: "Requires paid add-ons & plugins",
    agency: "Extra $1,500+ development fee",
  },
  {
    feature: "Menu, Price & Photo Updates",
    atech: "Message our team — done in 24–48h",
    diy: "You spend your own nights doing it",
    agency: "Slow support tickets + hourly billing",
  },
  {
    feature: "Transparent SME Pricing & Ownership",
    atech: "Clear one-time + cancel-anytime care",
    diy: "Cheap upfront, costs hours & lost sales",
    agency: "$4,000+ upfront + 12-month lock-in",
  },
];

export const MONTHLY_WORK_CADENCE = [
  {
    tag: "Always-On Infrastructure",
    title: "Managed Cloud Hosting, SSL & Speed",
    description:
      "We monitor uptime 24/7, renew SSL certificates, apply security & framework patches, and keep mobile load speeds sub-second so you never lose a shopper.",
  },
  {
    tag: "On-Demand Storefront Edits",
    title: "Add, Edit or Remove Anything Fast",
    description:
      "New pastry drop, updated prices, seasonal catering tray, fresh photos, or public-holiday hours? Send our team a quick request — live in 24–48 hours.",
  },
  {
    tag: "Search Growth (SEO & GEO)",
    title: "Monthly Google Keyword & AI Freshness",
    description:
      "We refine suburb keywords, keep Google Business Profile details aligned, refresh llms.txt AI search data, and publish seasonal landing/promo updates.",
  },
  {
    tag: "Conversion Optimization",
    title: "Continuous Revenue & Lead Tweaks",
    description:
      "We spotlight your highest-margin items, refresh Google Reviews, test CTA placement, and proactively suggest improvements that bring more direct calls & orders.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Check Your DM or Start From Zero",
    description:
      "Reviewing a preview we built for you? Tell us what to add or remove. Don't have a website yet? Share your business name & Instagram — we design everything from scratch.",
  },
  {
    step: "02",
    title: "We Customize & Optimize for Google + AI",
    description:
      "Our team builds your brand-matched design, menu or service showcase, direct ordering/lead forms, and Local Google SEO + GEO foundation.",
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
      "New seasonal item, price tweak, holiday hours, or fresh Google keyword push? Just message our team or submit our quick form — we handle it for you.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Ahtesham",
    role: "Founder & Client Partner",
    badge: "Founder • Direct Builder Access",
    bio: "Your direct line to Built by ATECH. Ahtesham works one-on-one with bakery and SME owners across Australia, the US, UK, and New Zealand to scope first-time builds, handle rapid preview edits, and drive real local growth.",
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
    name: "Google SEO, GEO & Care Pod",
    role: "Search Growth & Ongoing Support",
    badge: "Google + ChatGPT/AI Ready",
    bio: "Focused on ranking local SMEs for high-intent Google keywords, Google Maps, and AI assistants while executing your ongoing menu, pricing, and seasonal updates within 24–48 hours.",
    highlight: "You run the business — we handle every update and search signal.",
  },
];

export const FAQS = [
  {
    q: "I have never had a website for my business before — can you build everything from scratch?",
    a: "Yes! Many of our SME clients start with only an Instagram page, Facebook page, or Google Maps listing. You don't need any technical knowledge or prepared copy — just share your business name, socials, and menu/services, and our team handles the design, wording, Google SEO keywords, domain setup, and launch end-to-end.",
  },
  {
    q: "I received a DM with a preview website for my shop — what should I do next?",
    a: "Simply reply to our team's message in your inbox or use the Talk to Our Team form on this page to tell us anything you want added, edited, or removed (menu items, prices, photos, hours, colors, or wording). We'll refine your preview fast so you see the exact finished result before going live.",
  },
  {
    q: "How do Google keywords, Local SEO, and GEO actually bring me customers?",
    a: "When locals search Google for phrases like 'best bakery near me', 'halal donuts Brooklyn', or 'office catering Sydney', our structured Local SEO pages, schema markup, and fast load speeds push your business higher in results. And with GEO (llms.txt + structured data), AI tools like ChatGPT, Gemini, and Perplexity recommend your exact business too.",
  },
  {
    q: "How does your payment model work (one-time build + monthly subscription)?",
    a: "You pay a clear one-time build fee to design, engineer, and launch your complete website, paired with an optional monthly care subscription covering managed hosting, SSL, unlimited routine edits (add or remove anything via DM), and ongoing Google SEO & GEO updates. We invoice cleanly in USD, GBP, AUD, or NZD via Stripe, Wise, or PayPal.",
  },
  {
    q: "Do I own my domain and website content, and am I locked into a contract?",
    a: "You always retain 100% ownership of your domain name, brand, photography, and business content. Our monthly care plans are completely month-to-month with zero long-term lock-in — you stay because we genuinely save you hours every month and help grow your sales.",
  },
  {
    q: "Which countries do you work with, and how fast are edits?",
    a: "We build and manage websites for small and medium businesses across Australia, the USA, UK, New Zealand, Canada, Ireland, and similar markets. Submit a quick request to our team anytime in your timezone — routine edits are typically live within 24–48 hours.",
  },
];
