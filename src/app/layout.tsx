import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ATECH_BRAND, FAQS } from "@/data/atech";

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
  title:
    "ATECH | Done-For-You Bakery & SME Websites, Local SEO & GEO (US, UK, AU, NZ)",
  description: ATECH_BRAND.description,
  keywords: [
    "ATECH web agency",
    "bakery website builder",
    "SME website design USA UK Australia New Zealand",
    "local SEO for bakeries",
    "GEO generative engine optimization for small business",
    "done for you bakery website",
    "direct ordering bakery website",
    "Moe's Doughs website",
    "On The Dough website",
  ],
  openGraph: {
    title: "ATECH — Websites, Local SEO & GEO for Bakeries & Local SMEs",
    description:
      "We build high-converting websites for bakeries & local SMEs across the USA, UK, Australia & New Zealand — and handle everything for you. Check your DM or message @ahtesham5_.",
    type: "website",
    locale: "en_US",
    siteName: "ATECH",
    images: [
      {
        url: "/images/work/onthedough-hero.jpg",
        width: 1200,
        height: 630,
        alt: "ATECH Bakery & SME Websites — Moe's Doughs & On The Dough",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ATECH | Bakery & SME Websites, Local SEO & GEO",
    description:
      "We build your website, optimize Google & AI search (GEO), and handle every edit for you. Serving USA, UK, Australia & New Zealand.",
    images: ["/images/work/onthedough-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: ATECH_BRAND.fullName,
    alternateName: ATECH_BRAND.name,
    url: ATECH_BRAND.siteUrl,
    description: ATECH_BRAND.description,
    areaServed: [
      "United States",
      "United Kingdom",
      "Australia",
      "New Zealand",
      "Canada",
      "Ireland",
    ],
    founder: {
      "@type": "Person",
      name: ATECH_BRAND.contact.leadName,
      sameAs: [ATECH_BRAND.contact.instagramProfileUrl],
    },
    sameAs: [ATECH_BRAND.contact.instagramProfileUrl],
    serviceType: [
      "Bakery Website Design & Development",
      "Small & Medium Business (SME) Web Development",
      "Local SEO Services",
      "Generative Engine Optimization (GEO)",
      "Monthly Website Care & Management",
    ],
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
      <body className="min-h-screen bg-[#0C0D10] text-[#FAF7F2] antialiased selection:bg-[#E5BC41] selection:text-[#0C0D10]">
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
