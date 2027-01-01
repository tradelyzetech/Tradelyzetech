import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/api",
        "/cart",
        "/checkout",
        "/account",
        "/wishlist",
        "/order-confirmed",
      ],
    },
    sitemap: `${BRAND_CONFIG.siteUrl}/sitemap.xml`,
  };
}
