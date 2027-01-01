import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms governing orders, pricing, and use of ${BRAND_CONFIG.name}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <InfoPageShell
      eyebrow="Legal"
      title="Terms & Conditions"
      intro={`By placing an order with ${BRAND_CONFIG.name}, you agree to the terms below regarding dynamic pricing, crafting timelines, and insured delivery.`}
      sections={[
        {
          heading: "Dynamic Pricing",
          body: [
            "Displayed prices update with live precious-metal reference rates and currency exchange rates (USD / CAD). All final order totals are verified server-side at checkout.",
          ],
        },
      ]}
    />
  );
}
