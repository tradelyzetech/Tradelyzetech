import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: `FAQ | ${BRAND_CONFIG.name}`,
  description:
    "Frequently asked questions about insured USA & Canada shipping, 30-day returns, sizing, lab-grown certification, and payments.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Page Header */}
      <section className="w-full bg-plum-noir py-20 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-pure-white leading-tight font-normal">
            Frequently Asked Questions
          </h1>
          <p className="font-inter text-[14px] md:text-[15px] text-pearl/85 tracking-[0.05em] font-light mt-3">
            Everything you need to know about your {BRAND_CONFIG.name} experience
          </p>
        </div>
      </section>

      {/* SECTION 1 — FAQ */}
      <section className="py-[60px] px-4 md:px-0">
        <div className="max-w-[860px] mx-auto">
          <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal text-center">
            Customer Care &amp; Policies
          </h2>
          <div className="w-[60px] h-[1px] bg-plum-noir mx-auto mt-4 mb-8" />

          <div className="space-y-2">
            {/* Q1 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>
                  How long does shipping take and how can I track my order?
                </span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Insured express shipping is complimentary on qualifying orders
                over $500 USD across the United States &amp; Canada. Once
                crafted and inspected, parcels arrive within 2&ndash;5 business
                days depending on destination. Track your shipment anytime on
                our{" "}
                <Link
                  href="/track-order"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Track Order
                </Link>{" "}
                page.
              </p>
            </details>

            {/* Q2 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>What is your return and exchange policy?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                We offer a 30-day hassle-free return window across the USA &amp;
                Canada with prepaid insured return instructions on eligible
                pieces. Read full details in our{" "}
                <Link
                  href="/return-refund-policy"
                  className="text-plum-noir hover:underline font-medium"
                >
                  30-Day Return Policy
                </Link>
                .
              </p>
            </details>

            {/* Q3 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>How do I determine my ring or bracelet size?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Finding your perfect fit is easy! Check out our interactive{" "}
                <Link
                  href="/size-guide"
                  className="text-plum-noir hover:underline font-medium"
                >
                  US &amp; CA Size Guide
                </Link>{" "}
                for millimeter conversion charts, bracelet clearances, and
                necklace length previews.
              </p>
            </details>

            {/* Q4 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>Are your lab-grown diamonds certified?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Yes, absolutely. Our center and featured lab-grown diamonds are
                independently graded and certified by IGI or GIA. Find more
                detailed information on our{" "}
                <Link
                  href="/certificate"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Certificate Info
                </Link>{" "}
                page.
              </p>
            </details>

            {/* Q5 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>
                  Where can I learn more about how lab-grown diamonds are made?
                </span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Lab-grown diamonds are chemically and optically identical to
                mined diamonds. You can discover the science and ethics behind
                them on our{" "}
                <Link
                  href="/learn"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Learn
                </Link>{" "}
                page.
              </p>
            </details>

            {/* Q6 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>Can I request a custom jewelry design?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                We would love to bring your unique vision to life! Please visit
                our{" "}
                <Link
                  href="/custom-order"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Custom Order
                </Link>{" "}
                page to submit your inquiry and upload up to three inspiration
                photos.
              </p>
            </details>

            {/* Q7 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>Do you ship across both the USA and Canada?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Yes! We provide full-value insured express delivery across all
                50 US states, Washington, D.C., and Canadian provinces, with
                adult signature required on receipt. See our{" "}
                <Link
                  href="/shipping-warranty"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Shipping &amp; Lifetime Warranty
                </Link>{" "}
                page for full details.
              </p>
            </details>

            {/* Q8 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>What currencies and payment methods are accepted?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Prices are displayed and settled in US Dollars (USD) or Canadian
                Dollars (CAD) based on your selected country. We accept PayPal
                and major international cards (Visa, Mastercard, American
                Express) via Cashfree International. Cash on Delivery is not
                supported.
              </p>
            </details>

            {/* Q9 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>How should I care for and clean my jewelry?</span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                To keep your pieces sparkling, avoid harsh chemicals and store
                them properly. For a detailed guide, please see our{" "}
                <Link
                  href="/care"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Care Instructions
                </Link>
                .
              </p>
            </details>

            {/* Q10 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>
                  Can I cancel or modify my order after it is placed?
                </span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Orders can usually be modified or canceled within 24 hours of
                placement. Please contact our support team immediately at{" "}
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="text-plum-noir hover:underline font-medium"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
                .
              </p>
            </details>

            {/* Q11 */}
            <details className="group border-b border-border-pearl py-5 cursor-pointer">
              <summary className="flex justify-between items-center list-none [&::-webkit-details-marker]:hidden font-cormorant text-[20px] text-ink font-medium focus:outline-none">
                <span>
                  Is my jewelry covered by a Lifetime Warranty and free
                  resizing?
                </span>
                <span className="text-plum-noir font-light text-[22px] block group-open:hidden leading-none">
                  +
                </span>
                <span className="text-plum-noir font-light text-[22px] hidden group-open:block leading-none">
                  &minus;
                </span>
              </summary>
              <p className="mt-3 font-inter text-[15px] text-muted leading-[1.8] font-light pl-2">
                Yes! Every solid 14K, 18K Gold, and Platinum piece carries our
                Lifetime Manufacturing Warranty plus complimentary 1st-year ring
                resizing (within 1 full US / CA size). Visit our{" "}
                <Link
                  href="/shipping-warranty"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Shipping &amp; Lifetime Warranty
                </Link>{" "}
                page to learn more.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
