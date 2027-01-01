import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Certification & Authenticity",
  description: "Verify your IGI or GIA lab-grown diamond grading certificate.",
  alternates: { canonical: "/certificate" },
};

export default function CertificatePage() {
  return (
    <InfoPageShell
      eyebrow="Assurance"
      title="IGI & GIA Certification"
      intro="Every centerpiece diamond is accompanied by an independent grading dossier matching its laser-inscribed girdle number."
      sections={[
        {
          heading: "What Your Certificate Includes",
          body: [
            "Exact carat weight, cut grade, color grade, clarity grade, polish, symmetry, fluorescence, and dimensional plot.",
          ],
        },
      ]}
    />
  );
}
