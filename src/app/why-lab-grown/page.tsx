import type { Metadata } from "next";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { EditorialPageLayout } from "@/components/content/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Why Lab-Grown Diamonds",
  description: "Optically, chemically, and physically identical to mined diamonds with transparent origin.",
  alternates: { canonical: "/why-lab-grown" },
};

export default function WhyLabGrownPage() {
  return (
    <EditorialPageLayout
      eyebrow="Origin & Science"
      title="Why Lab-Grown Diamonds"
      intro="Real carbon diamonds grown above ground — sharing the identical crystal structure, hardness, fire, and brilliance of mined diamonds."
      heroImage={EDITORIAL_MEDIA.whyDiamondMacro}
      heroImageAlt="Macro view of certified lab-grown diamond facets"
      blocks={[
        {
          eyebrow: "Independent Grading",
          heading: "Same 10/10 Hardness. Same Labs.",
          paragraphs: [
            "IGI and GIA evaluate lab-grown diamonds with the exact same rigorous 4Cs standards used worldwide for fine jewelry.",
          ],
          image: EDITORIAL_MEDIA.whyCraftInspection,
          imageAlt: "Diamond quality inspection under magnification",
        },
        {
          eyebrow: "Modern Value",
          heading: "Uncompromised Size, Clarity & Peace of Mind",
          paragraphs: [
            "Choose larger carat weights, D–F colorless grades, and VVS–VS1 eye-clean clarity with complete origin traceability — free from conflict and excess retail markup.",
          ],
          image: EDITORIAL_MEDIA.whyEverydayLuxury,
          imageAlt: "Everyday luxury lab-grown diamond collection",
          bullets: [
            "100% authentic carbon crystal (CVD & HPHT)",
            "Laser-inscribed girdle serial number",
            "Identical brilliance under every light source",
          ],
        },
      ]}
    />
  );
}
