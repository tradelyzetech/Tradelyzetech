import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Why Lab-Grown Diamonds",
  description: "Optically, chemically, and physically identical to mined diamonds with transparent origin.",
  alternates: { canonical: "/why-lab-grown" },
};

export default function WhyLabGrownPage() {
  return (
    <InfoPageShell
      eyebrow="Origin & Science"
      title="Why Lab-Grown Diamonds"
      intro="Real carbon diamonds created above ground—graded to the exact same IGI and GIA standards as mined diamonds."
      sections={[
        {
          heading: "100% Real Diamonds",
          body: [
            "Lab-grown diamonds share the identical crystal structure, hardness (10 on the Mohs scale), fire, and brilliance of mined diamonds.",
          ],
        },
        {
          heading: "Independent Grading & Traceability",
          body: [
            "Every center stone comes with its official laboratory dossier and laser-inscribed report number along the diamond girdle.",
          ],
        },
      ]}
    />
  );
}
