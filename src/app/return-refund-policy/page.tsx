import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: `30-Day Returns & Refund Policy | ${BRAND_CONFIG.name}`,
  description:
    "Enjoy 30-day hassle-free returns across the USA & Canada with prepaid insured return instructions, USD/CAD refunds, and clear cancellation terms.",
  alternates: { canonical: "/return-refund-policy" },
};

export default function ReturnRefundPolicyPage() {
  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Page Header */}
      <section className="w-full bg-plum-noir py-20 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-pure-white leading-tight font-normal">
            Return &amp; Refund Policy
          </h1>
          <p className="font-inter text-[14px] md:text-[15px] text-pearl/85 tracking-[0.05em] font-light mt-3">
            We want you to be completely satisfied with your purchase.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-[60px] px-6 sm:px-8 lg:px-12 bg-pure-white">
        <div className="max-w-[860px] mx-auto space-y-10">
          {/* Return Window & Conditions */}
          <div>
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              30-Day Free Return Window (USA &amp; Canada)
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              We offer a 30-calendar-day hassle-free return and exchange window
              from the date your insured shipment is delivered. To be eligible
              for a return, the following conditions must be met:
            </p>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>
                The item must be completely unworn, unused, undamaged, and
                unaltered.
              </li>
              <li>
                The original invoice, IGI or GIA diamond grading certificate,
                and all original security tags must be intact.
              </li>
              <li>
                All original presentation boxes and any promotional gifts
                included must be returned with the item.
              </li>
            </ul>
          </div>

          {/* How to Return */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Prepaid Insured Return Process
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              All returns must be authorized through our Customer Care team so
              we can issue a Return Merchandise Authorization (RMA). Please do
              not independently ship items back without authorization, as
              unverified packages are not covered by our transit insurance.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              For authorized USA &amp; Canada returns, we email a pre-insured
              express return label along with secure drop-off or pickup
              instructions.
            </p>
          </div>

          {/* Non-eligible Items */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Non-Eligible Items
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              The following items are final sale unless they arrive damaged or
              defective:
            </p>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>Custom-designed or bespoke jewelry pieces</li>
              <li>Engraved or personalized items</li>
              <li>Items altered or resized after purchase</li>
              <li>Items specifically marked as final sale</li>
            </ul>
          </div>

          {/* Refund Timeline */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              USD &amp; CAD Refund Timeline
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Once your return arrives at our inspection center, our Quality
              Assurance team verifies the piece and diamond certificate within 2
              business days. Approved refunds are processed in your original
              payment currency (USD or CAD) within 5 to 7 business days back to
              your PayPal account or original card.
            </p>
          </div>

          {/* Cancellation */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Order Cancellation
            </h2>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>
                <strong className="text-ink font-medium">
                  Standard Orders:
                </strong>{" "}
                Can be canceled for a full refund anytime prior to courier
                dispatch.
              </li>
              <li>
                <strong className="text-ink font-medium">
                  Custom &amp; Personalized Orders:
                </strong>{" "}
                Can only be canceled within 24 hours of placement, provided
                crafting has not yet begun.
              </li>
            </ul>
          </div>

          {/* Link to Shipping & Lifetime Warranty */}
          <div className="border-t border-border-pearl pt-8">
            <div className="bg-pearl border border-border-pearl rounded-lg p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-cormorant text-[22px] text-ink font-normal">
                  Looking for Shipping or Lifetime Warranty coverage?
                </h3>
                <p className="font-inter text-[13.5px] text-muted font-light mt-1">
                  Review insured transit protection, signature rules, and
                  complimentary 1st-year ring resizing.
                </p>
              </div>
              <Link
                href="/shipping-warranty"
                className="shrink-0 px-6 py-3 bg-plum-noir text-pure-white font-inter text-[11px] font-medium uppercase tracking-[1.8px] hover:bg-velvet-noir transition-colors text-center"
              >
                Shipping &amp; Warranty
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
