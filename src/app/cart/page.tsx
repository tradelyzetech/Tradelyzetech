import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { getAllActiveProducts } from "@/lib/catalog";
import CartClient from "@/components/cart/CartClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `Shopping Bag | ${BRAND_CONFIG.name}`,
  description: `Review your selected lab-grown diamond jewelry pieces before secure checkout at ${BRAND_CONFIG.name}.`,
  alternates: { canonical: "/cart" },
};

export default async function CartPage() {
  const catalogProducts = await getAllActiveProducts();
  return <CartClient catalogProducts={catalogProducts} />;
}
