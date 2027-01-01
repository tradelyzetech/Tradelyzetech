import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { EditorialPageLayout } from "@/components/content/EditorialPageLayout";

export const metadata: Metadata = {
  title: "Certification & Grading",
  description: `Every qualifying ${BRAND_CONFIG.name} lab-grown diamond comes with independent IGI or GIA certification and laser girdle inscription.`,
  alternates: { canonical: "/certificate" },
};

export default function CertificatePage() {
  return (
    <EditorialPageLayout
      eyebrow="Verified Authenticity"
      title="Independent Diamond Certification"
      intro="Complete transparency on every stone: qualifying center diamonds include an independent IGI or GIA grading report paired with a microscopic laser inscription on the girdle."
      heroImage={EDITORIAL_MEDIA.certFolioRing}
      heroImageAlt="Lab-grown diamond certification folio presented with solitaire ring"
      blocks={[
        {
          eyebrow: "Grading Standards",
          heading: "IGI & GIA Report Verification",
          paragraphs: [
            "Each certificate documents exact carat weight, measurements, cut, polish, symmetry, color, clarity, fluorescence, and growth method — matching the report number engraved directly on your diamond.",
            "Original grading folios ship inside your insured velvet presentation box to any address in the United States or Canada.",
          ],
          image: EDITORIAL_MEDIA.certGirdleLoupe,
          imageAlt: "Jeweler loupe inspecting a laser-inscribed diamond girdle",
          bullets: [
            "Microscopic laser inscription matched to your online report number",
            "Full dimensional, facet proportion, and clarity plot documentation",
            "Pre-shipment verification by our in-house quality team",
          ],
        },
        {
          eyebrow: "Peace of Mind",
          heading: "Built for Insurance & Appraisal",
          paragraphs: [
            `Every ${BRAND_CONFIG.name} order also includes a detailed invoice breaking down metal karat, net weight, stone specifications, and craftsmanship for seamless North American jewelry insurance coverage.`,
          ],
          image: EDITORIAL_MEDIA.whyCraftInspection,
          imageAlt: "Quality inspection of certified diamond jewelry before dispatch",
        },
      ]}
    />
  );
}
