/**
 * Single source of truth for TradeLyze brand identity.
 * Update here once the final brand name, domain, and contact details are ready.
 */
export const BRAND_CONFIG = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "TradeLyze",
  tagline: "Fine Lab-Grown Diamond Jewelry",
  description:
    "Certified lab-grown diamond jewelry crafted for modern moments. Insured express delivery across the USA & Canada.",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/+$/, ""),
  contact: {
    email: "tradelyzetech@gmail.com",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918320574683",
  },
  shipping: {
    countries: ["US", "CA"] as const,
    carrierLabel: "Insured Express Courier",
    freeShippingThresholdUsd: 500,
    returnWindowDays: 30,
  },
  social: {
    instagram: "",
    pinterest: "",
    facebook: "",
  },
} as const;

export type BrandConfig = typeof BRAND_CONFIG;
