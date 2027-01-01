import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Shipping & Warranty",
  description: "Insured express courier delivery to the USA & Canada and lifetime craftsmanship care.",
  alternates: { canonical: "/shipping-warranty" },
};

export default function ShippingWarrantyPage() {
  return (
    <InfoPageShell
      eyebrow="Assurance"
      title="Shipping & Warranty"
      intro="Every shipment is insured for its full value in transit and requires an adult signature upon delivery."
      sections={[
        {
          heading: "Delivery Timelines",
          body: [
            "USA: estimated 7–10 business days via insured express air. Canada: estimated 9–12 business days via insured express air.",
          ],
        },
        {
          heading: "Craftsmanship Warranty",
          body: [
            "We stand behind our prong settings, structural workmanship, and certification authenticity for the lifetime of your piece.",
          ],
        },
      ]}
    />
  );
}
