export interface BlogPillar {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  redditSource: string;
  serviceCtaTitle: string;
  serviceCtaCopy: string;
  benchmarkRows: {
    metric: string;
    withoutSystem: string;
    withAtech: string;
  }[];
  coreChecklist: string[];
}

export const BLOG_PILLARS: BlogPillar[] = [
  {
    id: "bakery-websites",
    name: "Bakery & Café Websites",
    shortName: "Websites",
    badge: "Storefront & UX",
    description:
      "Mobile-first bakery, donut shop, pizzeria, and café websites engineered to convert hungry local searchers into daily pickup and catering orders.",
    redditSource: "r/Bakery & r/smallbusiness",
    serviceCtaTitle: "Need a Custom Bakery or Café Website Built Fast?",
    serviceCtaCopy:
      "We design, build, and launch mobile-first storefronts tailored to your exact menu and brand in 5–7 days — with 24–48h ongoing edits.",
    benchmarkRows: [
      { metric: "Mobile Page Load", withoutSystem: "4.5s–8s (PDF menus)", withAtech: "<1.0s instant tap menu" },
      { metric: "Daily Cutoff Control", withoutSystem: "Manual DM apologies", withAtech: "Clear bake-time & pickup windows" },
      { metric: "Menu & Price Edits", withoutSystem: "Late-night DIY wrestling", withAtech: "Send 1 message — live in 24–48h" },
    ],
    coreChecklist: [
      "Replace heavy PDF menus with fast, scannable mobile HTML cards with clear dietary/halal/allergen tags.",
      "Place 7-day opening hours, free parking notes, and a 1-tap Google Maps directions button above the fold.",
      "Include daily order cutoffs and lead times so online requests never outpace fresh kitchen bake capacity.",
      "Display verified Google Reviews alongside real in-store photography of your top-margin signature items.",
      "Connect direct click-to-call, pre-order, and catering quote buttons so mobile shoppers convert in under 30 seconds.",
    ],
  },
  {
    id: "beating-delivery-apps",
    name: "Beating Delivery App Fees",
    shortName: "0% App Fees",
    badge: "Margin Rescue",
    description:
      "Practical hybrid playbooks for keeping 25%–35% margins away from UberEats, DoorDash, and Deliveroo by converting repeat locals to direct ordering.",
    redditSource: "r/restaurateur & r/restaurantowners",
    serviceCtaTitle: "Stop Losing 28%–35% of Every Order to Delivery Apps",
    serviceCtaCopy:
      "We build zero-commission direct pickup, pre-order, and catering flows that turn repeat regulars into high-margin direct buyers.",
    benchmarkRows: [
      { metric: "Platform Commission", withoutSystem: "25%–35% per order", withAtech: "0% marketplace commission" },
      { metric: "Customer Data Ownership", withoutSystem: "Owned by the app", withAtech: "100% owned by your shop" },
      { metric: "Monthly Profit Kept (40 orders/wk)", withoutSystem: "$0 retained", withAtech: "+$1,200 to $2,400+/mo saved" },
    ],
    coreChecklist: [
      "Treat UberEats and DoorDash strictly as paid customer discovery by marking up app menus 20%–30% to protect net margins.",
      "Keep your direct website prices matching in-store counter pricing so regulars see an immediate financial reason to order direct.",
      "Slip a printed QR flyer inside every delivery bag offering an easy 1-tap direct pickup link for their next visit.",
      "Train counter staff to gently remind repeat pickup customers about your direct website and skip-the-line pre-order flow.",
      "Track weekly direct order volume so you can measure exact monthly commission dollars saved.",
    ],
  },
  {
    id: "custom-erp-costing",
    name: "Bakery ERP & Recipe Costing",
    shortName: "ERP & Costing",
    badge: "Operations & Margins",
    description:
      "Escaping broken Excel VLOOKUP spreadsheets with lightweight custom bakery & SME ERPs covering nested sub-recipes, gram costing, and daily bake sheets.",
    redditSource: "r/Bakery & r/restaurantowners",
    serviceCtaTitle: "Ready to Replace Fragile Spreadsheets With a Custom SME ERP?",
    serviceCtaCopy:
      "Built by ATECH engineers lightweight ERPs tailored to your exact recipes, supplier prices, daily production sheets, and wholesale invoicing.",
    benchmarkRows: [
      { metric: "Ingredient Cost Tracking", withoutSystem: "Broken Excel VLOOKUPs", withAtech: "Standardized gram/mL live costing" },
      { metric: "Nested Sub-Recipes", withoutSystem: "Manual guesswork", withAtech: "Auto-rolled dough, ganache & fillings" },
      { metric: "Margin Leakage Caught", withoutSystem: "Discovered months late", withAtech: "Instant alert on supplier price hikes" },
    ],
    coreChecklist: [
      "Standardize every raw ingredient into a single base unit (grams or milliliters) before building recipe formulas.",
      "Separate base sub-recipes (buttercream, sourdough levain, ganache) so one butter price change updates every finished SKU automatically.",
      "Focus rigorous inventory counts on top-20 high-cost inputs (butter, chocolate, cream, meats, nuts) instead of counting pennies of salt.",
      "Bake packaging boxes, parchment, oven electricity/gas, and labor minutes directly into your true unit cost.",
      "Sync daily pre-orders and wholesale invoices directly into your morning kitchen production sheet to cut waste.",
    ],
  },
  {
    id: "remote-back-office",
    name: "Remote Back-Office & Admin",
    shortName: "Back-Office",
    badge: "Paperwork Relief",
    description:
      "Reclaiming 15+ hours a week from midnight paperwork, supplier invoices, Xero/QuickBooks receipt prep, inbox ping-pong, and compliance admin.",
    redditSource: "r/smallbusiness & r/Bakery",
    serviceCtaTitle: "You Bake & Serve — Let Our Remote Team Handle the Paperwork",
    serviceCtaCopy:
      "We assemble dedicated remote back-office support for supplier invoices, Xero/QuickBooks prep, catering follow-ups, and daily admin.",
    benchmarkRows: [
      { metric: "Owner Admin Hours / Week", withoutSystem: "12–18 hrs (late nights)", withAtech: "Under 2 hrs weekly review" },
      { metric: "Annual Admin Cost", withoutSystem: "$55k–$70k local hire", withAtech: "Fraction of cost via remote pod" },
      { metric: "Invoice & Receipt Backlog", withoutSystem: "Shoebox at tax time", withAtech: "Categorized weekly in Xero/QBO" },
    ],
    coreChecklist: [
      "Separate general back-office admin (inboxes, scheduling, quote chasing) from structured bookkeeping prep (Xero/QuickBooks reconciliation).",
      "Adopt instant mobile receipt capture (Dext, Hubdoc, or shared invoice inbox) so zero paper receipts pile up on the counter.",
      "Document a 1-page standard operating checklist for weekly supplier invoice entry, roster prep, and catering follow-ups.",
      "Set a single 15-minute weekly review rhythm where your back-office lead flags exceptions instead of interrupting morning bake shifts.",
      "Price your menu and catering packages to comfortably cover operational support so the business scales without burning you out.",
    ],
  },
  {
    id: "local-seo-gbp",
    name: "Google Local SEO & Maps",
    shortName: "Local SEO",
    badge: "Google Rankings",
    description:
      "Fixing Google Business Profile invisibility, winning the Local 3-Pack for 'near me' searches, and aligning NAP citations across AU, US, UK & NZ.",
    redditSource: "r/localSEO & r/SEO",
    serviceCtaTitle: "Want to Rank Higher on Google Maps & Local Search?",
    serviceCtaCopy:
      "Every Built by ATECH website ships with LocalBusiness schema, suburb keyword targeting, and clean Google Business Profile alignment.",
    benchmarkRows: [
      { metric: "Google Map Pack Visibility", withoutSystem: "Buried on page 3", withAtech: "Targeted primary + secondary categories" },
      { metric: "NAP & Citation Hygiene", withoutSystem: "Mismatched hours/phone", withAtech: "100% synced across Google, Apple & site" },
      { metric: "Review Velocity", withoutSystem: "Stale reviews from 2022", withAtech: "Steady weekly QR-driven 5-star reviews" },
    ],
    coreChecklist: [
      "Audit your Google Business Profile status in an incognito search to rule out unverified profiles, soft suspensions, or rejected URLs.",
      "Choose the single highest-intent Primary Category (e.g., Bakery, Donut Shop, Cafe) and add accurate secondary categories sparingly.",
      "Keep your GBP business name strictly matching storefront signage — never stuff city keywords into your profile name.",
      "Verify exact Name, Address, and Phone (NAP) consistency across your website footer, Google Maps, Apple Maps, and local directories.",
      "Place a clean review QR code at the checkout counter to maintain steady weekly review recency.",
    ],
  },
  {
    id: "ai-search-geo",
    name: "AI Search & GEO",
    shortName: "AI GEO",
    badge: "ChatGPT & Gemini",
    description:
      "Generative Engine Optimization (GEO) using llms.txt, structured menus, and verified FAQ schema so ChatGPT, Gemini, and Perplexity recommend your shop.",
    redditSource: "r/SEO & r/smallbusiness",
    serviceCtaTitle: "Get Recommended by ChatGPT, Google Gemini & Perplexity",
    serviceCtaCopy:
      "We build llms.txt knowledge profiles, structured menu entities, and FAQPage JSON-LD into every SME site from day one.",
    benchmarkRows: [
      { metric: "AI Assistant Discovery", withoutSystem: "Invisible to LLMs", withAtech: "Clean llms.txt + structured JSON-LD" },
      { metric: "Menu & Dietary Accuracy", withoutSystem: "AI guesses or hallucinates", withAtech: "Verified Halal/Vegan/GF prices & hours" },
      { metric: "Voice & AI Overview Pulls", withoutSystem: "Skipped for big chains", withAtech: "Direct Q&A answers ready for citations" },
    ],
    coreChecklist: [
      "Publish a clean /llms.txt file summarizing your exact business name, address, hours, signature menu items, pricing, and dietary standards.",
      "Embed complete JSON-LD structured data (LocalBusiness/Bakery, OfferCatalog, and FAQPage) directly in static server-rendered HTML.",
      "Answer real local buyer questions verbatim (e.g., 'Is it 100% halal?', 'Do you offer free parking?', 'How many guests does catering serve?').",
      "Keep your core entity facts identical across your website, Google Business Profile, Instagram bio, and Apple Business Connect.",
      "Refresh seasonal specials and holiday hours monthly so AI search engines always cite accurate, up-to-date details.",
    ],
  },
  {
    id: "catering-wholesale",
    name: "Catering, Cakes & Wholesale",
    shortName: "Catering & B2B",
    badge: "High-Ticket Orders",
    description:
      "Replacing chaotic custom-cake DM ping-pong and manual café wholesale texts with structured calculators, lead-time rules, and automated B2B invoicing.",
    redditSource: "r/Bakery & r/smallbusiness",
    serviceCtaTitle: "Land $300–$2,000+ Catering & Wholesale Orders Without DM Chaos",
    serviceCtaCopy:
      "We build interactive catering calculators, custom box/cake inquiry flows, and B2B wholesale ordering portals tailored to your margins.",
    benchmarkRows: [
      { metric: "Average Order Value", withoutSystem: "$18–$28 walk-in", withAtech: "$180–$1,500+ corporate/party spreads" },
      { metric: "Quote Back-and-Forth", withoutSystem: "12+ scattered texts/DMs", withAtech: "1 structured form with all details" },
      { metric: "Allergen / Date Mistakes", withoutSystem: "High manual risk", withAtech: "Required fields + automated summary" },
    ],
    coreChecklist: [
      "Package catering into 3 clear guest-count tiers (e.g., 10–15, 25–35, 45–60 guests) so office managers can approve budgets immediately.",
      "Require pickup/delivery date, headcount, dietary restrictions, and budget upfront on a structured quote builder.",
      "Set clear deposit rules (e.g., 50% upfront for custom cakes and large events) to eliminate last-minute no-shows.",
      "Give wholesale café accounts a simple cutoff time (e.g., 2 PM for next-morning bake) tied directly to your kitchen production sheet.",
      "Follow up every corporate catering order 48 hours later with a quick re-order link for next month's team meeting.",
    ],
  },
  {
    id: "regional-playbooks",
    name: "AU, US, UK & NZ Playbooks",
    shortName: "AU/US/UK/NZ",
    badge: "Regional SME Guides",
    description:
      "Country-specific operational, tax-prep, local directory, and digital growth strategies tailored to Australia, the United States, the UK, and New Zealand.",
    redditSource: "r/smallbusiness, r/AusFinance & r/smallbusinessuk",
    serviceCtaTitle: "Built for Local SMEs in Australia, USA, UK & New Zealand",
    serviceCtaCopy:
      "From Sydney & Melbourne to New York, London & Auckland — we build and support SME websites, ERPs, and back-office workflows in your currency.",
    benchmarkRows: [
      { metric: "Local Market Fit", withoutSystem: "Generic US-only copy", withAtech: "Tailored AU/UK/NZ/US spelling & currency" },
      { metric: "Bookkeeping Stack Sync", withoutSystem: "Disorganized receipts", withAtech: "Xero (AU/UK/NZ) & QuickBooks (US) ready" },
      { metric: "Local Directory Citations", withoutSystem: "Missing regional listings", withAtech: "Aligned with TrueLocal, Yell, Yelp & GBP" },
    ],
    coreChecklist: [
      "Use native local spelling, currency formatting, and regional terminology (suburbs/postcodes in AU/UK/NZ; neighborhoods/ZIP codes in US).",
      "Align your bookkeeping receipt workflow with regional standards (Xero + BAS/GST prep in AU/NZ; MTD/VAT in UK; QuickBooks/sales tax in US).",
      "Claim and verify top regional directories alongside Google Maps (TrueLocal/Yellow Pages AU, Yell UK, Yelp/Apple Maps US, Yellow NZ).",
      "Display local trust cues prominently (Halal certification, allergen compliance, local parking, transit stops, and suburb delivery zones).",
      "Price services clearly with transparent tax-inclusive or tax-exclusive conventions matching local buyer expectations.",
    ],
  },
  {
    id: "first-time-websites",
    name: "First Website (From Zero)",
    shortName: "Start From Zero",
    badge: "Zero-to-One SME",
    description:
      "Step-by-step guidance for family-run bakeries, trades, clinics, salons, and local shops launching their very first professional website with zero tech skills.",
    redditSource: "r/smallbusiness & r/Entrepreneur",
    serviceCtaTitle: "Don't Have a Website Yet? Launch Yours in 5–7 Days",
    serviceCtaCopy:
      "Send us your Instagram/Google link and menu or services — our team handles design, copywriting, Google SEO, domain setup, and launch.",
    benchmarkRows: [
      { metric: "Time to Launch", withoutSystem: "3–6 months stalled DIY", withAtech: "5–7 business days done-for-you" },
      { metric: "Owner Tech Homework", withoutSystem: "Plugins, DNS & hosting", withAtech: "Send 3 basics — we handle 100%" },
      { metric: "Domain Ownership", withoutSystem: "Risk of agency lock-in", withAtech: "100% client-owned forever" },
    ],
    coreChecklist: [
      "Register a short, memorable .com or local domain under your own registrar account so you retain 100% ownership forever.",
      "Focus your first site on 5 high-impact elements: clear headline, top products/services, authentic photos, Google reviews, and 1-tap contact.",
      "Skip bloated multi-month features at launch — ship a fast, conversion-focused storefront in 7 days and expand based on real customer queries.",
      "Connect Google Search Console and sitemap.xml on launch day so Google starts indexing your business immediately.",
      "Pair your launch with a simple monthly care plan so prices, hours, and specials never go out of date.",
    ],
  },
  {
    id: "margins-retention",
    name: "Margins, Reviews & Retention",
    shortName: "Growth & ROI",
    badge: "Profit Playbooks",
    description:
      "Turning one-time walk-ins and viral TikTok/Instagram visitors into lifelong regulars through smart menu pricing, review velocity, and seasonal drops.",
    redditSource: "r/smallbusiness & r/Bakery",
    serviceCtaTitle: "Turn Every Local Visitor Into a Repeat High-Margin Customer",
    serviceCtaCopy:
      "We pair conversion-engineered websites with monthly seasonal promos, weekend drop spotlights, and ongoing optimization.",
    benchmarkRows: [
      { metric: "Repeat Customer Rate", withoutSystem: "One-off social visits", withAtech: "Direct bookmark, pre-order & drop alerts" },
      { metric: "Seasonal Campaign Speed", withoutSystem: "Missed holiday windows", withAtech: "Promo banners live in 24–48h" },
      { metric: "Menu Profitability", withoutSystem: "Flat unoptimized menu", withAtech: "High-margin combos & boxes featured first" },
    ],
    coreChecklist: [
      "Spotlight your 3–5 highest-margin signature items or bundled dozen/family boxes right at the top of your mobile menu.",
      "Create predictable weekend specials or limited seasonal drops that give locals a reason to pre-order every Friday.",
      "Reply promptly to every Google review (positive and negative) to signal active hospitality to both shoppers and Google's algorithm.",
      "Plan seasonal holiday landing banners (Ramadan/Eid, Easter, Mother's Day, Christmas, EOFY/Thanksgiving) at least 3 weeks ahead.",
      "Review your top 10 selling items quarterly against updated supplier ingredient costs to protect net profit margins.",
    ],
  },
];
