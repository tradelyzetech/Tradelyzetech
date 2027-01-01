import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { EditorialPageLayout } from "@/components/content/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Jewelry Care & Maintenance",
  description: `Keep your ${BRAND_CONFIG.name} lab-grown diamond jewelry radiant for a lifetime with our atelier care routine.`,
  alternates: { canonical: "/care" },
};

export default function CarePage() {
  return (
    <EditorialPageLayout
      eyebrow="Lifetime Care"
      title="Jewelry Care & Maintenance"
      intro="Simple at-home habits keep your solid gold, platinum, and lab-grown diamonds shining with the exact fire they had on day one."
      heroImage={EDITORIAL_MEDIA.whyEverydayLuxury}
      heroImageAlt="Daily wear fine lab-grown diamond jewelry care"
      blocks={[
        {
          eyebrow: "Weekly Refresh",
          heading: "Gentle At-Home Cleaning",
          paragraphs: [
            "Oils, lotions, and everyday dust form a thin film behind diamond pavilions, softening sparkle. A quick soak in warm water with a few drops of mild dish soap restores brilliance immediately.",
            "Brush gently beneath the gallery with a soft-bristle brush, rinse thoroughly in clean water, and pat dry with a lint-free microfiber cloth.",
          ],
          image: EDITORIAL_MEDIA.craftSettingMacro,
          imageAlt: "Macro view of diamond prongs and gallery setting",
          bullets: [
            "Remove rings before heavy lifting, swimming pools, or harsh chemicals",
            "Apply perfumes, sprays, and hand creams before putting jewelry on",
            "Store each piece separately in a soft pouch to prevent scratching",
          ],
        },
        {
          eyebrow: "Atelier Service",
          heading: "Annual Prong & Setting Check",
          paragraphs: [
            "Micro-pavé and fine prong settings benefit from a yearly inspection under magnification to confirm every stone remains secure. Reach out to our concierge anytime for professional cleaning or prong tightening.",
          ],
          image: EDITORIAL_MEDIA.whyCraftInspection,
          imageAlt: "Jeweler inspecting prongs and stone security under magnification",
        },
      ]}
      ctaLabel="Contact Concierge"
      ctaHref="/contact"
    />
  );
}
