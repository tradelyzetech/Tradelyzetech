import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Diamond Education",
  description: "Learn about the 4Cs—Cut, Color, Clarity, and Carat—for lab-grown diamonds.",
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <InfoPageShell
      eyebrow="Education Hub"
      title="Understanding the 4Cs"
      intro="Choose your diamond with confidence using the four global grading standards: Cut, Color, Clarity, and Carat weight."
      sections={[
        {
          heading: "Cut — The Source of Brilliance",
          body: [
            "Cut governs how well a diamond reflects light. An Ideal or Excellent cut produces vivid sparkle even in soft indoor lighting.",
          ],
        },
        {
          heading: "Color & Clarity",
          body: [
            "Most collectors select D–G color (colorless to near-colorless) paired with VVS2–VS1 clarity, which appears completely eye-clean.",
          ],
        },
      ]}
    />
  );
}
