import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Private Offers",
  description: "Seasonal privileges and complimentary insured shipping across the USA & Canada.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  return (
    <InfoPageShell
      eyebrow="Privileges"
      title="Current Offers"
      intro="Complimentary insured express delivery across the United States & Canada on qualifying orders over $500 USD."
      sections={[
        {
          heading: "Complimentary Engraving",
          body: [
            "Add a personal date, initials, or meaningful phrase (up to 24 characters) at no extra charge on eligible rings and bands.",
          ],
        },
      ]}
    />
  );
}
