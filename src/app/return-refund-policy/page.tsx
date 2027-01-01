import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Returns & Refund Policy",
  description: `${BRAND_CONFIG.shipping.returnWindowDays}-day returns on unworn, non-engraved eligible jewelry.`,
  alternates: { canonical: "/return-refund-policy" },
};

export default function ReturnRefundPage() {
  return (
    <InfoPageShell
      eyebrow="Client Care"
      title="Returns & Refunds"
      intro={`Enjoy a ${BRAND_CONFIG.shipping.returnWindowDays}-day return window on eligible, unworn pieces returned with their original IGI/GIA certificate and presentation box.`}
      sections={[
        {
          heading: "Eligibility",
          body: [
            "Custom bespoke designs and personalized engraved pieces are final sale, though we remain available for resizing and lifetime care.",
          ],
        },
      ]}
    />
  );
}
