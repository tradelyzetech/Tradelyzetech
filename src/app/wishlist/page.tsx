import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { getAllActiveProducts } from "@/lib/catalog";
import WishlistClient from "@/components/wishlist/WishlistClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `Saved Edit & Wishlist | ${BRAND_CONFIG.name}`,
  description: `Compare your favorite ${BRAND_CONFIG.name} lab-grown diamond rings, earrings, and bracelets in one curated view.`,
  alternates: { canonical: "/wishlist" },
};

export default async function WishlistPage() {
  const allProducts = await getAllActiveProducts();
  const featuredProducts = allProducts.filter((p) => p.isFeatured).slice(0, 4);
  return (
    <WishlistClient
      allProducts={allProducts}
      featuredProducts={featuredProducts}
    />
  );
}
