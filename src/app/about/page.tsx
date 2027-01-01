import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import AboutExperience from "@/components/about/AboutExperience";

export const metadata: Metadata = {
  title: `About Us | ${BRAND_CONFIG.name}`,
  description: `Discover how ${BRAND_CONFIG.name} brings IGI & GIA certified lab-grown diamonds and solid 14K/18K gold craftsmanship direct from master cutters to USA & Canada collectors.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <AboutExperience />
    </div>
  );
}
