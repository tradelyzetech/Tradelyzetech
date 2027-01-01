import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Ring Size Guide (US & Canada)",
  description: "Convert inner diameter and circumference measurements to US & Canadian ring sizes.",
  alternates: { canonical: "/size-guide" },
};

const ROWS = [
  { size: "US / CA 4", diameter: "14.9 mm", circ: "46.8 mm" },
  { size: "US / CA 5", diameter: "15.7 mm", circ: "49.3 mm" },
  { size: "US / CA 6", diameter: "16.5 mm", circ: "51.9 mm" },
  { size: "US / CA 7", diameter: "17.3 mm", circ: "54.4 mm" },
  { size: "US / CA 8", diameter: "18.1 mm", circ: "57.0 mm" },
  { size: "US / CA 9", diameter: "19.0 mm", circ: "59.5 mm" },
  { size: "US / CA 10", diameter: "19.8 mm", circ: "62.1 mm" },
];

export default function SizeGuidePage() {
  return (
    <div>
      <InfoPageShell
        eyebrow="Sizing Reference"
        title="Ring Size Guide"
        intro="The United States and Canada use identical numeric ring sizing. Measure the inner diameter of a comfortable ring at room temperature."
        sections={[
          {
            heading: "Quick Reference",
            body: ROWS.map(
              (r) => `${r.size} — Inner Diameter: ${r.diameter} · Circumference: ${r.circ}`
            ),
          },
          {
            heading: "Between Two Sizes?",
            body: [
              "For wider bands (3mm+) or stacking rings, choose the half size up. Our concierge is happy to help you confirm your fit on WhatsApp before crafting begins.",
            ],
          },
        ]}
      />
    </div>
  );
}
