import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import SizeGuideExperience from "@/components/size-guide/SizeGuideExperience";

export const metadata: Metadata = {
  title: `US & CA Ring, Bracelet & Necklace Size Guide | ${BRAND_CONFIG.name}`,
  description:
    "Find your exact US & Canada ring size with our interactive millimeter & inch converter, compare diamond tennis bracelet and bangle clearances, and preview 14–20 inch necklace lengths.",
  alternates: { canonical: "/size-guide" },
};

export default function SizeGuidePage() {
  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <SizeGuideExperience />
    </div>
  );
}
