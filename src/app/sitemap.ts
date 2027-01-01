import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: BRAND_CONFIG.siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
