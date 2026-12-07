import type { Metadata } from "next";
import { ATECH_BRAND } from "@/data/atech";
import { ALL_BLOG_SUMMARIES } from "@/data/blogs";
import { BlogHubClient } from "@/components/BlogHubClient";

export const metadata: Metadata = {
  title:
    "300 E-E-A-T Bakery & SME Growth Guides | Websites, ERP, Back-Office, SEO & GEO — Built by ATECH",
  description:
    "Explore 300 operator-tested E-E-A-T guides for bakeries, cafés, and small-to-medium businesses across Australia, the USA, UK, and New Zealand — covering direct ordering, custom ERPs, remote back-office admin, Google Local SEO, and AI Search (GEO).",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Built by ATECH Knowledge Hub — 300 Bakery & SME Growth Guides",
    description:
      "Real operator playbooks on websites, beating 30% UberEats/DoorDash fees, custom bakery ERPs, remote back-office teams, Google Maps SEO, and AI Search (GEO).",
    url: `${ATECH_BRAND.siteUrl}/blog`,
    type: "website",
  },
};

export default function BlogIndexPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Built by ATECH — 300 E-E-A-T Bakery & SME Growth Guides",
    url: `${ATECH_BRAND.siteUrl}/blog`,
    description:
      "Comprehensive E-E-A-T resource hub covering bakery & SME websites, zero-commission direct ordering, custom ERPs, remote back-office support, Local SEO, and AI Search (GEO).",
    numberOfItems: ALL_BLOG_SUMMARIES.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BlogHubClient articles={ALL_BLOG_SUMMARIES} />
    </>
  );
}
