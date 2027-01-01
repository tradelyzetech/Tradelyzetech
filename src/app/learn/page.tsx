import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import DiamondEducationHub from "@/components/learn/DiamondEducationHub";

export const metadata: Metadata = {
  title: `Diamond & Metal Education Guide | ${BRAND_CONFIG.name}`,
  description:
    "Explore our interactive 4Cs guide, diamond shape ratios, 14K vs 18K gold & platinum comparison, and CVD vs HPHT lab-grown diamond science.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <DiamondEducationHub />
    </div>
  );
}
