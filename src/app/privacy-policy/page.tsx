import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND_CONFIG.name} collects, protects, and handles customer information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <InfoPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      intro={`Your privacy matters. ${BRAND_CONFIG.name} uses personal data strictly to fulfill orders, verify insured delivery, and provide concierge support.`}
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "Contact details, shipping addresses in the USA or Canada, order snapshots, and optional custom-order reference images. Payment credentials are processed directly by Cashfree International and PayPal.",
          ],
        },
      ]}
    />
  );
}
