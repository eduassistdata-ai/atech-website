import type { MetadataRoute } from "next";
import { ATECH_BRAND } from "@/data/atech";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: ATECH_BRAND.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
