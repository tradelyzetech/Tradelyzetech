import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "About Us",
  description: `Discover the vision and craftsmanship behind ${BRAND_CONFIG.name} lab-grown diamond jewelry.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow="Our Maison"
      title={`About ${BRAND_CONFIG.name}`}
      intro="Fine lab-grown diamond jewelry crafted with architectural clarity, transparent pricing, and direct insured delivery across the United States and Canada."
      sections={[
        {
          heading: "Our Philosophy",
          body: [
            `${BRAND_CONFIG.name} pairs heirloom goldsmithing with modern diamond creation—offering unmistakable brilliance without retail markups or opaque sourcing.`,
            "Every ring, pendant, stud, and tennis bracelet is built to order with hand-selected IGI and GIA certified stones.",
          ],
        },
        {
          heading: "Direct Atelier Transparency",
          body: [
            "We break down every piece clearly across metal purity, net weight, lab-grown diamond selection, and craftsmanship so you always know exactly what you are investing in.",
          ],
        },
      ]}
    />
  );
}
