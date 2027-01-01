import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { EditorialPageLayout } from "@/components/content/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Diamond & Metal Education",
  description: `Learn the 4Cs of lab-grown diamonds, cut geometry, and precious metal choices at ${BRAND_CONFIG.name}.`,
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <EditorialPageLayout
      eyebrow="Education Guide"
      title="The 4Cs & Precious Metals"
      intro="A clear, specialist guide to choosing the ideal lab-grown diamond proportions, color, clarity, and solid gold or platinum setting."
      heroImage={EDITORIAL_MEDIA.learnDiamondAnatomy}
      heroImageAlt="Diamond anatomy and facet proportions diagram"
      blocks={[
        {
          eyebrow: "Cut & Light Return",
          heading: "Why Cut Defines Brilliance",
          paragraphs: [
            "Among the 4Cs — Cut, Color, Clarity, and Carat — Cut has the strongest influence on how a diamond captures and returns light. Ideal proportions unlock crisp scintillation across indoor and natural daylight.",
            "Every center stone curated by our gemologists is screened for symmetry, polish, and light performance rather than relying on paper grades alone.",
          ],
          image: EDITORIAL_MEDIA.whyDiamondMacro,
          imageAlt: "Close-up macro photograph of lab-grown diamond facets",
          bullets: [
            "Color grades curated in D–F (Colorless) for crisp white brilliance",
            "Clarity curated in VVS1–VS1 (eye-clean under natural viewing)",
            "Ideal & Excellent cut proportions verified under magnification",
          ],
        },
        {
          eyebrow: "Precious Alloys",
          heading: "14K Gold, 18K Gold & 950 Platinum",
          paragraphs: [
            "Solid 14K gold offers exceptional everyday scratch resistance for engagement rings and bracelets. 18K gold provides a richer alloy density and heirloom feel, while 950 platinum delivers naturally white durability.",
          ],
          image: EDITORIAL_MEDIA.learnMetalAlloys,
          imageAlt: "Solid gold and platinum jewelry metal alloys",
          bullets: [
            "14K Solid Gold: balanced strength and refined luster for daily wear",
            "18K Solid Gold: higher pure-gold content for heirloom pieces",
            "950 Platinum: hypoallergenic, dense, and naturally white",
          ],
        },
      ]}
    />
  );
}
