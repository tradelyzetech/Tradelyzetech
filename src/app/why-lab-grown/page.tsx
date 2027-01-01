import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import WhyLabGrownExperience from "@/components/why/WhyLabGrownExperience";

export const metadata: Metadata = {
  title: `Why Lab-Grown Diamonds | ${BRAND_CONFIG.name}`,
  description: `Compare optical properties, carat-for-budget value, IGI & GIA certification standards, and solid 14K gold craftsmanship at ${BRAND_CONFIG.name}.`,
  alternates: { canonical: "/why-lab-grown" },
};

export default function WhyLabGrownPage() {
  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <WhyLabGrownExperience />
    </div>
  );
}
