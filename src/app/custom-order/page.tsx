import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Bespoke & Custom Orders",
  description: "Design your custom lab-grown diamond engagement ring or fine jewelry piece.",
  alternates: { canonical: "/custom-order" },
};

export default function CustomOrderPage() {
  return (
    <InfoPageShell
      eyebrow="Bespoke Atelier"
      title="Create a Custom Piece"
      intro="Have a dream engagement ring or heirloom idea? Chat directly with our concierge via WhatsApp or upload inspiration sketches once our checkout & inquiry submission flow is activated in Phase 6."
      sections={[
        {
          heading: "How Bespoke Works",
          body: [
            "Share your diamond shape, approximate carat weight, metal preference (14K, 18K, or Platinum), and budget range. We reply with curated stone options and a 3D CAD render before crafting.",
          ],
        },
      ]}
      ctaLabel="Explore Signature Pieces"
      ctaHref="/shop"
    />
  );
}
