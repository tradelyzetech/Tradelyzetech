import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import CraftShowcase from "@/components/craft/CraftShowcase";

export const metadata: Metadata = {
  title: `Our Craft & Atelier Process | ${BRAND_CONFIG.name}`,
  description: `Explore the four-stage bench process behind every ${BRAND_CONFIG.name} lab-grown diamond piece: 0.05 mm CAD calibration, recycled 14K/18K gold casting, microscopic setting, and IGI inspection.`,
  alternates: { canonical: "/our-craft" },
};

export default function OurCraftPage() {
  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <CraftShowcase />
    </div>
  );
}
