import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: `Privacy Policy | ${BRAND_CONFIG.name}`,
  description: `${BRAND_CONFIG.name} respects your privacy and is committed to protecting your personal data across the United States & Canada.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Page Header */}
      <section className="w-full bg-plum-noir py-20 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-cormorant italic text-[40px] md:text-[52px] text-pure-white leading-tight font-normal">
            Privacy Policy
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
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              {BRAND_CONFIG.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;) respects your privacy and is committed to
              protecting your personal data. This policy explains what
              information we collect, how we use it, and your rights regarding
              it.
            </p>
          </div>

          {/* Information We Collect */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Information We Collect
            </h2>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>
                <strong className="text-ink font-medium">
                  Personal details you provide:
                </strong>{" "}
                name, email address, phone number, and delivery address, when
                you register an account, place an order, submit a custom design
                request, or contact us
              </li>
              <li>
                <strong className="text-ink font-medium">
                  Payment information:
                </strong>{" "}
                processed securely by PayPal or Cashfree International &mdash;
                we do not store your card or banking details on our own servers
              </li>
              <li>
                <strong className="text-ink font-medium">
                  Account &amp; authentication data:
                </strong>{" "}
                securely managed through Supabase Auth when you create an
                account or sign in
              </li>
              <li>
                <strong className="text-ink font-medium">
                  Order history and preferences:
                </strong>{" "}
                items purchased, country/currency preference (USD or CAD),
                wishlist items, and reviews you submit
              </li>
              <li>
                <strong className="text-ink font-medium">
                  Reference uploads &amp; local storage:
                </strong>{" "}
                inspiration images attached to bespoke inquiries (stored via
                ImageKit CDN) and local browser storage (such as your shopping
                bag and wishlist contents)
              </li>
            </ul>
          </div>

          {/* How We Use Your Information */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              How We Use Your Information
            </h2>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>To process, craft, insure, and deliver your orders</li>
              <li>
                To communicate with you about your orders (confirmations, order
                status, tracking, invoices)
              </li>
              <li>To manage your account and provide customer support</li>
              <li>To improve our website, sizing tools, and services</li>
            </ul>
          </div>

          {/* Sharing Your Information */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Sharing Your Information
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light mb-4">
              We do not sell your personal data. We share information only as
              necessary with:
            </p>
            <ul className="space-y-3 font-inter text-[15px] text-muted font-light list-disc pl-5 leading-[1.8]">
              <li>
                <strong className="text-ink font-medium">
                  PayPal &amp; Cashfree International
                </strong>
                , to process USD and CAD payments securely
              </li>
              <li>
                Our insured express courier partners, to fulfill and deliver
                your orders across the United States &amp; Canada
              </li>
              <li>
                <strong className="text-ink font-medium">Resend</strong>, our
                email service provider, to send order, inquiry, and
                account-related emails
              </li>
              <li>
                <strong className="text-ink font-medium">
                  Supabase &amp; ImageKit
                </strong>
                , our secure database, authentication, and media hosting
                providers
              </li>
            </ul>
          </div>

          {/* Data Security */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Data Security
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              We use encrypted HTTPS transport, row-level access controls, and
              privacy-safe order lookup checks (requiring both order number and
              matching checkout email) to protect your personal data from
              unauthorized access, loss, or misuse.
            </p>
          </div>

          {/* Your Rights */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Your Privacy Rights (USA &amp; Canada)
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              Depending on your location (including residents of California and
              other US states with consumer privacy laws, as well as Canadian
              provinces under PIPEDA), you may request access to, correction of,
              or deletion of your personal data at any time by contacting us
              below. We do not sell your personal information. Certain order
              records may be retained where required for warranty tracking,
              fraud prevention, and applicable tax or commercial law.
            </p>
          </div>

          {/* Cookies & Local Storage */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Cookies &amp; Local Storage
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              We use essential cookies and browser local storage to remember
              your selected country/currency (USA/USD or Canada/CAD), shopping
              bag, saved wishlist, and authenticated session.
            </p>
          </div>

          {/* Changes to This Policy */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Changes to This Policy
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              We may update this policy from time to time. Changes will be
              posted on this page.
            </p>
          </div>

          {/* Contact Us */}
          <div className="border-t border-border-pearl pt-8">
            <h2 className="font-cormorant text-[28px] md:text-[32px] text-ink font-normal mb-4">
              Contact Us
            </h2>
            <p className="font-inter text-[15px] text-muted leading-[1.8] font-light">
              For any privacy-related questions or requests, please reach us via
              our Contact page or email:
            </p>
            <ul className="mt-4 space-y-2 font-inter text-[15px] text-muted font-light leading-[1.8]">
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
                <strong className="text-ink font-medium">Storefront:</strong>{" "}
                {BRAND_CONFIG.name} (United States &amp; Canada)
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
