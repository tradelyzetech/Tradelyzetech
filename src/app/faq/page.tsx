import type { Metadata } from "next";
import { InfoPageShell } from "@/components/content/InfoPageShell";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about lab-grown diamonds, USA & Canada shipping, payments, and returns.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <InfoPageShell
      eyebrow="Help Center"
      title="Frequently Asked Questions"
      intro="Everything you need to know before ordering your certified lab-grown diamond jewelry."
      sections={[
        {
          heading: "Are your diamonds real and certified?",
          body: [
            "Yes. Every lab-grown diamond is real carbon with identical brilliance and hardness to mined diamonds, accompanied by independent IGI or GIA grading.",
          ],
        },
        {
          heading: "Do you ship to both the USA and Canada?",
          body: [
            "Yes—we ship exclusively to the United States (USD) and Canada (CAD) via fully insured express courier with mandatory adult signature.",
          ],
        },
        {
          heading: "Which payment methods do you accept?",
          body: [
            "We accept Cashfree International (major cards) and PayPal Business checkout in both USD and CAD.",
          ],
        },
      ]}
    />
  );
}
