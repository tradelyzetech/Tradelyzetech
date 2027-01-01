import type { Metadata } from "next";
import { Suspense } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  getActiveCollections,
  getAllActiveProducts,
  getVisibleSettingStyles,
} from "@/lib/catalog";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Shop Lab-Grown Diamond Jewelry",
  description: `Explore certified lab-grown diamond rings, earrings, necklaces, and bracelets at ${BRAND_CONFIG.name}. Insured shipping across the USA & Canada.`,
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, collections, settingStyles] = await Promise.all([
    getAllActiveProducts(),
    getActiveCollections(),
    getVisibleSettingStyles(),
  ]);

  return (
    <div className="bg-pure-white text-ink">
      <section className="border-b border-border-pearl bg-pearl">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-14">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            Fine Collection
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-ink">
            Lab-Grown Diamond Jewelry
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted leading-relaxed">
            Every piece is individually crafted and priced transparently with
            live gold rates, certified lab-grown diamonds, and insured express
            delivery across the United States &amp; Canada.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 text-xs uppercase tracking-[0.2em] text-muted">
            Loading collection...
          </div>
        }
      >
        <ShopCatalogClient
          products={products}
          collections={collections}
          settingStyles={settingStyles}
        />
      </Suspense>
    </div>
  );
}
