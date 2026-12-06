import type { MetadataRoute } from "next";
import { ATECH_BRAND } from "@/data/atech";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${ATECH_BRAND.siteUrl}/sitemap.xml`,
  };
}
