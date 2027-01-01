import type { Metadata } from "next";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { EditorialPageLayout } from "@/components/content/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Our Craft",
  description: "From 3D CAD design to master hand setting and microscopic inspection.",
  alternates: { canonical: "/our-craft" },
};

export default function OurCraftPage() {
  return (
    <EditorialPageLayout
      eyebrow="Atelier Process"
      title="Our Craftsmanship"
      intro="Every piece travels through four meticulous stages — architectural CAD engineering, lost-wax casting, master hand setting, and microscopic quality inspection."
      heroImage={EDITORIAL_MEDIA.craftGoldsmithBench}
      heroImageAlt="Goldsmith bench inside the diamond atelier"
      blocks={[
        {
          eyebrow: "Stage 01–02",
          heading: "Precision Hand Setting Under Magnification",
          paragraphs: [
            "Each diamond is matched by eye and loupe for color, clarity, and cut symmetry before master setters sculpt every prong for seamless hold and maximum light entry.",
          ],
          image: EDITORIAL_MEDIA.craftSettingMacro,
          imageAlt: "Close-up of diamond setting craftsmanship",
        },
        {
          eyebrow: "Stage 03–04",
          heading: "Mirror Finishing & Lifetime Durability",
          paragraphs: [
            "After multi-stage polishing, every mounting undergoes ultrasonic cleaning, prong security testing, and certificate verification prior to insured dispatch.",
          ],
          image: EDITORIAL_MEDIA.craftFinishedArtistry,
          imageAlt: "Finished lab-grown diamond ring artistry",
          bullets: [
            "Balanced low-profile baskets to prevent snagging",
            "Nickel-safe recycled 14K, 18K gold & 950 platinum",
            "Full-value insured courier delivery with adult signature",
          ],
        },
      ]}
      ctaLabel="Start Bespoke Piece"
      ctaHref="/custom-order"
    />
  );
}
