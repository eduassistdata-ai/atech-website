import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ATECH_BRAND, FAQS, MONTHLY_PLANS, ONE_TIME_PLANS } from "@/data/atech";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0C0D10",
};

export const metadata: Metadata = {
  metadataBase: new URL(ATECH_BRAND.siteUrl),
  alternates: {
    canonical: "/",
  },
  title:
    "Built by ATECH | Bakery & SME Websites, Google Local SEO & GEO (AU, US, UK, NZ)",
  description: ATECH_BRAND.description,
  keywords: [
    "Built by ATECH",
    "ATECH web studio",
    "bakery website design",
    "bakery website builder Australia",
    "bakery website design USA UK New Zealand",
    "small business website design",
    "SME website development",
    "first website for small business",
    "build a website for my bakery",
    "local SEO for bakeries and cafes",
    "Google SEO for small business",
    "GEO generative engine optimization",
    "AI search optimization for local business",
    "zero commission direct ordering website",
    "restaurant and takeaway website builder",
    "done for you small business website",
    "monthly website care and maintenance SME",
    "Sydney bakery website designer",
    "Melbourne cafe website design",
    "Brooklyn donut shop website",
    "London small business web design",
    "Auckland SME website builder",
    "Moe's Doughs website",
    "On The Dough website",
  ],
  openGraph: {
    title: "Built by ATECH — Bakery & SME Websites, Google SEO & AI Search (GEO)",
    description:
      "We build done-for-you websites for bakeries & local SMEs across Australia, USA, UK & New Zealand — whether editing your preview or building your very first site from scratch.",
    url: ATECH_BRAND.siteUrl,
    type: "website",
    locale: "en_US",
    siteName: "Built by ATECH",
    images: [
      {
        url: "/images/work/onthedough-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Built by ATECH — Bakery & SME Websites (Moe's Doughs & On The Dough)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Built by ATECH | Bakery & SME Websites, Google SEO & GEO",
    description:
      "We build your website from scratch or customize your preview, rank your Google keywords & AI search (GEO), and handle every edit for you.",
    images: ["/images/work/onthedough-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: ATECH_BRAND.brandMark,
    alternateName: [ATECH_BRAND.name, ATECH_BRAND.fullName],
    url: ATECH_BRAND.siteUrl,
    description: ATECH_BRAND.description,
    priceRange: "$499 - $1,750+ USD",
    areaServed: [
      "Australia",
      "United States",
      "United Kingdom",
      "New Zealand",
      "Canada",
      "Ireland",
    ],
    founder: {
      "@type": "Person",
      name: ATECH_BRAND.contact.leadName,
    },
    serviceType: [
      "Bakery Website Design & Development",
      "Small & Medium Business (SME) Website Development",
      "First-Time Business Website Creation",
      "Google Local SEO & Keyword Optimization",
      "Generative Engine Optimization (GEO)",
      "Monthly Website Care & Management",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Built by ATECH SME Website & Monthly Care Packages",
      itemListElement: [
        ...ONE_TIME_PLANS.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} (One-Time Build)`,
          description: plan.subtitle,
          price: plan.usdPrice,
          priceCurrency: "USD",
        })),
        ...MONTHLY_PLANS.map((plan) => ({
          "@type": "Offer",
          name: `${plan.name} (Monthly Subscription)`,
          description: plan.subtitle,
          price: plan.usdMonthly,
          priceCurrency: "USD",
        })),
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0C0D10] pb-20 text-[#FAF7F2] antialiased selection:bg-[#E5BC41] selection:text-[#0C0D10] lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
