import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import JewelryCareExperience from "@/components/care/JewelryCareExperience";

export const metadata: Metadata = {
  title: `Fine Jewelry Care & Cleaning Guide | ${BRAND_CONFIG.name}`,
  description:
    "Keep your lab-grown diamond rings, earrings, and solid 14K/18K gold luminous with our safe 5-step home wash, precious metal care guide, and annual studio servicing.",
  alternates: { canonical: "/care" },
};

export default function CarePage() {
  return (
    <div className="w-full bg-pure-white">
      <JewelryCareExperience />
    </div>
  );
}
