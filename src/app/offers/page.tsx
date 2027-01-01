import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { getActivePromoCodes, getAllActiveProducts } from "@/lib/catalog";
import OffersExperience from "@/components/offers/OffersExperience";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `Private Offers & Curated Markdowns | ${BRAND_CONFIG.name}`,
  description:
    "Explore limited-time privileges and seasonal markdowns on IGI and GIA-certified lab-grown diamond rings, earrings, pendants, and solid 14K/18K gold jewelry.",
  alternates: { canonical: "/offers" },
};

export default async function OffersPage() {
  const [allProducts, promos] = await Promise.all([
    getAllActiveProducts(),
    getActivePromoCodes(),
  ]);

  const saleProducts = allProducts.filter(
    (p) => p.comparePriceUsd !== null && p.comparePriceUsd > p.livePriceUsd
  );

  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <OffersExperience saleProducts={saleProducts} promos={promos} />
    </div>
  );
}
