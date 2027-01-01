import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { getAllActiveProducts } from "@/lib/catalog";

export const revalidate = 300;

const STATIC_ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/shop", priority: 0.9, changeFrequency: "daily" as const },
  { path: "/custom-order", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/offers", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/our-craft", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/why-lab-grown", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/learn", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/certificate", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/size-guide", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/care", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/shipping-warranty", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/track-order", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/return-refund-policy", priority: 0.4, changeFrequency: "yearly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = BRAND_CONFIG.siteUrl;
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const products = await getAllActiveProducts();
  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/shop/${product.slug}`,
    lastModified: new Date(product.createdAt),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticEntries, ...productEntries];
}
