import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { BRAND_CONFIG } from "@/config/brand";
import { CURRENCIES, DEFAULT_COUNTRY } from "@/config/currency";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-svh antialiased bg-pure-white text-ink">
        <CurrencyProvider
          initialCountry={DEFAULT_COUNTRY}
          initialCadPerUsdRate={CURRENCIES.CA.defaultRateFromUsd}
        >
          <CartProvider>
            <StorefrontChrome>{children}</StorefrontChrome>
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
