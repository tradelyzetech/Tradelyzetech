import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${BRAND_CONFIG.name}`,
  description: `Terms and conditions for using the ${BRAND_CONFIG.name} storefront and purchasing certified lab-grown diamond jewelry in the USA & Canada.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  const brand = BRAND_CONFIG.name;

  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Page Header */}
      <section className="w-full bg-plum-noir py-20 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-pure-white leading-tight font-normal">
            Terms &amp; Conditions
          </h1>
          <p className="font-inter text-[14px] md:text-[15px] text-pearl/80 tracking-[0.05em] font-light mt-3">
            Last Updated: January 2027
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-[60px] px-6 sm:px-8 lg:px-12 bg-pure-white">
        <div className="max-w-[860px] mx-auto space-y-10">
          <div>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              These Website Terms of Use and Sale govern access to and use of
              the {brand} storefront and purchases made through our website.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              In these Terms, &ldquo;{brand}&rdquo;, &ldquo;we&rdquo;,
              &ldquo;our&rdquo; and &ldquo;us&rdquo; refer to {brand}, and
              &ldquo;customer&rdquo;, &ldquo;you&rdquo; and &ldquo;your&rdquo;
              refer to a person accessing the website or purchasing from us.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              By accessing or using the website, creating an account or placing
              an order, you agree to these Terms and the policies incorporated
              into them, including the Privacy Policy, Shipping &amp; Warranty
              Policy, Return &amp; Refund Policy, and any product-specific or
              promotional terms disclosed before purchase.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              If a product-specific or promotional term conflicts with these
              Terms, the more specific term disclosed before purchase will apply
              to that product or promotion. Mandatory statutory rights remain
              unaffected.
            </p>
          </div>

          {/* 1. Eligibility */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              1. Eligibility and Customer Information
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              Orders may be placed only by persons legally capable of entering
              into a binding contract under applicable law. A person under 18
              may browse the website under the supervision of a parent or legal
              guardian, but an order must be placed by an adult.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              You must provide accurate, current and complete account, billing,
              payment and delivery information. {brand} may place an order on
              hold, request verification, restrict an account or cancel an order
              where information cannot reasonably be verified or fraud is
              suspected.
            </p>
          </div>

          {/* 2. Products */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              2. Products and Pre-Purchase Information
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              {brand} offers fine jewelry made from precious metals, lab-grown
              diamonds and other materials described on the relevant product
              page.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              Before purchase, the product page or checkout displays metal
              purity and approximate weight, diamond details, dimensions,
              certification, total price in USD or CAD, applicable taxes,
              delivery estimate, and return/warranty eligibility.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Any diamond described as lab-grown, laboratory-grown, CVD-grown or
              HPHT-grown is laboratory-created and is not a natural or mined
              diamond. Its origin is disclosed on the product page, invoice,
              certificate or accompanying documentation.
            </p>
          </div>

          {/* 3. Hallmarking */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              3. Hallmarking, Invoice and Certification
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              All solid gold and platinum jewelry is stamped for metal purity
              (such as 14K, 18K, or PT950) in accordance with North American
              jewelry marking standards.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              The invoice states the product description, metal purity and net
              weight, diamond specifications, charges, taxes and currency paid.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Where an independent diamond certificate is stated on the product
              page, the corresponding IGI or GIA report is supplied. Small melee
              diamonds may be covered by a consolidated {brand} jewelry dossier.
            </p>
          </div>

          {/* 4. Images */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              4. Images, Dimensions and Manufacturing Variations
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              {brand} makes reasonable efforts to display products accurately.
              Images may be enlarged to show design details and may not
              represent actual size.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Minor differences in tone, polish, handmade finishing, dimensions
              or gram weight may result from lighting, screen calibration and
              normal crafting tolerances. Such differences are not treated as
              defects where the delivered piece materially matches confirmed
              specifications.
            </p>
          </div>

          {/* 5. Pricing */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              5. Pricing, Currencies and Obvious Errors
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              Prices on our storefront are displayed and billed in US Dollars
              (USD) or Canadian Dollars (CAD) based on your selected shipping
              country. Market precious-metal rates update dynamically; once an
              order is accepted and paid, later rate movements do not change its
              confirmed price.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              If a price, discount or product detail is clearly incorrect due to
              a technical or typographical error, {brand} may contact you to
              offer the corrected terms or cancel the order and refund the
              amount received.
            </p>
          </div>

          {/* 6. Order Acceptance */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              6. Order Placement and Acceptance
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Adding an item to your bag does not reserve it. Order acceptance
              remains subject to server-side price recalculation, payment
              verification, product availability, address checks, and
              fraud-prevention review. Where {brand} cancels a paid order, the
              refundable amount is returned to the original payment method.
            </p>
          </div>

          {/* 7. Payments */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              7. Payments and Verification
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Payments are settled securely in USD or CAD via PayPal Business or
              Cashfree International (supporting Visa, Mastercard, American
              Express, and approved cards/wallets). Cash on Delivery is not
              available.
            </p>
          </div>

          {/* 8. Cancellation */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              8. Cancellation and Customised Orders
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              Standard ready-to-ship orders may be cancelled prior to dispatch.
              Made-to-order, engraved, or bespoke custom orders may be cancelled
              within 24 hours only if sourcing or production has not begun.
            </p>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Restrictions on change-of-mind cancellations or returns do not
              limit remedies for an incorrect, damaged, defective, or materially
              misdescribed piece.
            </p>
          </div>

          {/* 9. Shipping */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              9. Shipping and Delivery
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              {brand} ships insured orders exclusively to verified street
              addresses across the United States and Canada. Complimentary
              insured shipping applies to qualifying orders over $500 USD
              equivalent. Adult signature is required upon delivery.
            </p>
          </div>

          {/* 10. Delivery Claims */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              10. Secure Delivery and Delivery Claims
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Risk in the product passes after successful signed delivery. If a
              package arrives damaged, tampered with, or missing an item,
              contact {brand} promptly (preferably within 48 hours) with your
              order number and photographs.
            </p>
          </div>

          {/* 11. Returns */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              11. Returns and Refunds
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Eligible USA &amp; Canada purchases qualify for a 30-calendar-day
              return window from delivery. Returned items must be unworn,
              unaltered, and include original packaging, invoice, and grading
              certificates. Approved refunds are processed in the original
              currency (USD or CAD) within 5–7 business days following
              inspection.
            </p>
          </div>

          {/* 12. Warranty */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              12. Warranty, Resizing and After-Sales Service
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Manufacturing warranty coverage covers verified structural or
              workmanship defects and excludes normal wear, accidental impact,
              chemical damage, loss, theft, or unauthorized third-party
              alterations. See our Shipping &amp; Warranty page for full
              details.
            </p>
          </div>

          {/* 13. Promotions */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              13. Offers, Coupons and Promotional Gifts
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Promotions are governed by their stated conditions, validity
              windows, and minimum purchase values. Unless expressly stated,
              promo codes cannot be combined or redeemed for cash.
            </p>
          </div>

          {/* 14. Accounts */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              14. Accounts, Intellectual Property &amp; Acceptable Use
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              You are responsible for keeping account credentials confidential.
              All {brand} text, graphics, product photography, videos, and
              designs are protected intellectual property and may not be copied
              or commercially reused without written permission.
            </p>
          </div>

          {/* 15. Liability */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              15. Liability &amp; Events Beyond Reasonable Control
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              To the extent legally permitted, {brand} is not responsible for
              indirect or consequential loss, unauthorized third-party repairs,
              or delays caused by events beyond reasonable control (including
              customs, weather, or carrier disruptions). Mandatory statutory
              consumer rights remain unaffected.
            </p>
          </div>

          {/* 16. Contact Details */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              16. Changes &amp; Contact Details
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              We may update these Terms for future orders; the version displayed
              when an order is placed governs that order.
            </p>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>
                <strong className="text-ink font-medium">Brand:</strong> {brand}
              </li>
              <li>
                <strong className="text-ink font-medium">Email:</strong>{" "}
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="text-plum-noir hover:underline"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <strong className="text-ink font-medium">WhatsApp:</strong> +
                {BRAND_CONFIG.contact.whatsappNumber}
              </li>
              <li>
                <strong className="text-ink font-medium">Markets Served:</strong>{" "}
                United States (USD) &amp; Canada (CAD)
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
