import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Our Craft",
  description: "From 3D CAD design to micro-pavé hand setting and quality inspection.",
  alternates: { canonical: "/our-craft" },
};

export default function OurCraftPage() {
  return (
    <InfoPageShell
      eyebrow="Atelier Process"
      title="Our Craftsmanship"
      intro="Every piece passes through four meticulous stages—precision engineering, lost-wax casting, master hand setting, and microscopic quality inspection."
      sections={[
        {
          heading: "1. Architectural CAD Design",
          body: [
            "Proportions, gallery height, and prong thickness are engineered digitally to balance maximum light return with effortless everyday comfort.",
          ],
        },
        {
          heading: "2. Master Hand Setting & Finishing",
          body: [
            "Each diamond is matched for color, clarity, and cut symmetry before being individually secured under magnification and mirror-polished.",
          ],
        },
      ]}
      ctaLabel="Start a Bespoke Piece"
      ctaHref="/custom-order"
    />
  );
}
