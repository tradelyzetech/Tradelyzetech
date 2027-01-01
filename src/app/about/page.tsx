import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { EditorialPageLayout } from "@/components/content/EditorialPageLayout";

export const metadata: Metadata = {
  title: "About Us",
  description: `Discover the story and atelier philosophy behind ${BRAND_CONFIG.name}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <EditorialPageLayout
      eyebrow="Our Maison"
      title={`About ${BRAND_CONFIG.name}`}
      intro="Certified lab-grown diamond jewelry crafted with architectural clarity, transparent pricing, and insured express delivery across the United States & Canada."
      heroImage={EDITORIAL_MEDIA.aboutAtelierStory}
      heroImageAlt={`${BRAND_CONFIG.name} jewelry atelier story`}
      blocks={[
        {
          eyebrow: "Modern Luxury",
          heading: "Direct From Master Jewelers to You",
          paragraphs: [
            `${BRAND_CONFIG.name} pairs generations of fine goldsmithing with ethical diamond creation — eliminating traditional retail markups while elevating precision and service.`,
            "Every ring, earring, pendant, and tennis bracelet is built to order in solid 14K, 18K gold, or 950 platinum using hand-selected IGI and GIA certified lab-grown diamonds.",
          ],
          image: EDITORIAL_MEDIA.craftGoldsmithBench,
          imageAlt: "Master jewelers bench in the atelier",
        },
        {
          eyebrow: "Everyday Brilliance",
          heading: "Designed to Be Worn Every Day",
          paragraphs: [
            "We engineer gallery heights, comfort-fit bands, and double-safety clasps so your jewelry feels effortless from morning errands to milestone celebrations.",
          ],
          image: EDITORIAL_MEDIA.aboutWear,
          imageAlt: "Fine lab-grown diamond jewelry worn effortlessly",
          bullets: [
            "Full transparent breakdown: metal, diamond, and craftsmanship",
            "Country-wise USD & CAD checkout for USA & Canada",
            "Complimentary engraving & lifetime prong care",
          ],
        },
      ]}
    />
  );
}
