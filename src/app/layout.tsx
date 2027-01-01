import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { BRAND_CONFIG } from "@/config/brand";
import { DEFAULT_COUNTRY } from "@/config/currency";
import {
  getActiveCollections,
  getFeaturedProducts,
  getPricingConfig,
} from "@/lib/catalog";
import { CurrencyProvider } from "@/components/providers/CurrencyProvider";
import { CartProvider } from "@/components/providers/CartProvider";
import { StorefrontChrome } from "@/components/layout/StorefrontChrome";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  title: {
    default: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.name}`,
  },
  description: BRAND_CONFIG.description,
  openGraph: {
    title: `${BRAND_CONFIG.name} — ${BRAND_CONFIG.tagline}`,
    description: BRAND_CONFIG.description,
    url: BRAND_CONFIG.siteUrl,
    siteName: BRAND_CONFIG.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#230f1d",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [collections, featured, pricing] = await Promise.all([
    getActiveCollections(),
    getFeaturedProducts(4),
    getPricingConfig(),
  ]);

  const trendingProducts = featured.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: p.category,
    priceUsd: p.livePriceUsd,
    imageUrl: p.images[0] || null,
  }));

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-svh antialiased bg-pure-white text-ink">
        <CurrencyProvider
          initialCountry={DEFAULT_COUNTRY}
          initialCadPerUsdRate={pricing.cadPerUsd}
        >
          <CartProvider>
            <StorefrontChrome
              collections={collections}
              trendingProducts={trendingProducts}
            >
              {children}
            </StorefrontChrome>
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
