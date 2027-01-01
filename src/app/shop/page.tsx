import type { Metadata } from "next";
import { Suspense } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { getActiveCollections, getAllActiveProducts } from "@/lib/catalog";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fine Lab-Grown Diamond Jewelry",
  description: `Shop certified lab-grown diamond rings, earrings, necklaces, pendants, bracelets, and bridal sets at ${BRAND_CONFIG.name}. Insured USA & Canada delivery.`,
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, collections] = await Promise.all([
    getAllActiveProducts(),
    getActiveCollections(),
  ]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-pure-white" />}>
      <ShopCatalogClient products={products} collections={collections} />
    </Suspense>
  );
}
