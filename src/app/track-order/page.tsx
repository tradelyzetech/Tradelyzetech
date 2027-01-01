import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Track insured USA & Canada express shipments for your TradeLyze order.",
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <InfoPageShell
      eyebrow="Order Status"
      title="Track Your Order"
      intro="Real-time order lookup with order number & email verification launches with Checkout in Phase 6. For immediate status updates, message our concierge on WhatsApp."
      sections={[
        {
          heading: "Insured Delivery Updates",
          body: [
            "Every order receives tracking notifications via email the moment it leaves our atelier.",
          ],
        },
      ]}
    />
  );
}
