import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Contact Concierge",
  description: `Reach ${BRAND_CONFIG.name} for sizing help, custom designs, or order inquiries.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <InfoPageShell
      eyebrow="Private Concierge"
      title="Contact Our Atelier"
      intro="Our diamond specialists assist USA and Canada clients daily with sizing, certification verification, and bespoke orders."
      sections={[
        {
          heading: "Direct Channels",
          body: [
            `Email: ${BRAND_CONFIG.contact.email}`,
            "WhatsApp Concierge: +91 8320574683 (instant replies via the button below).",
          ],
        },
      ]}
    />
  );
}
