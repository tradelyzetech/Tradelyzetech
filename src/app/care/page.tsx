import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Jewelry Care",
  description: "Keep your lab-grown diamond jewelry radiant with simple home care.",
  alternates: { canonical: "/care" },
};

export default function CarePage() {
  return (
    <InfoPageShell
      eyebrow="Lifetime Preservation"
      title="Jewelry Care Guide"
      intro="Simple rituals preserve the mirror polish of solid gold, platinum, and diamond facets for generations."
      sections={[
        {
          heading: "Routine Cleaning",
          body: [
            "Soak in warm water with a drop of mild dish soap for 15 minutes, brush gently beneath the stone with a soft toothbrush, rinse, and pat dry with a lint-free cloth.",
          ],
        },
        {
          heading: "Storage & Protection",
          body: [
            "Store each piece individually inside its lined box or travel pouch so diamonds never scratch neighboring metals.",
          ],
        },
      ]}
    />
  );
}
