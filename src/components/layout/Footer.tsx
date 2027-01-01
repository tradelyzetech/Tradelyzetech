"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Mail,
  Clock,
  MessageCircle,
  ArrowRight,
  Check,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const PAYMENT_BADGES = [
  "VISA",
  "MASTERCARD",
  "AMEX",
  "PAYPAL",
  "CASHFREE INTL",
  "INSURED EXPRESS",
] as const;

export function Footer() {
  const [isShopFooterOpen, setIsShopFooterOpen] = useState(false);
  const [isHelpFooterOpen, setIsHelpFooterOpen] = useState(false);
  const [isLearnFooterOpen, setIsLearnFooterOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError("");
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError("Please enter a valid email address.");
      return;
    }

    setIsSubscribing(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Subscription failed.");
      }
      setSubscribed(true);
      setNewsletterEmail("");
    } catch (err) {
      setNewsletterError(
        err instanceof Error ? err.message : "Unable to subscribe right now."
      );
    } finally {
      setIsSubscribing(false);
    }
  };

  const footerLinkClass =
    "text-[13px] font-inter font-light text-pearl/75 hover:text-pure-white transition-colors duration-200 inline-block";

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I have a question about your jewelry.`
  );

  return (
    <footer className="w-full bg-plum-noir text-pearl border-t border-pure-white/20 pt-14 sm:pt-16 pb-10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16">
      <div className="max-w-[1680px] mx-auto">
        {/* Top 5-Column Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_1fr_1fr_1.15fr] gap-8 lg:gap-6 xl:gap-10 pb-12 sm:pb-14">
          {/* Column 0: Brand + VIP Newsletter + Social Icons */}
          <div className="md:col-span-2 lg:col-span-1 space-y-5">
            <div>
              <Link
                href="/"
                className="font-serif text-[21px] sm:text-[23px] tracking-[0.22em] text-pure-white uppercase font-normal inline-block"
              >
                {BRAND_CONFIG.name}
              </Link>
              <p className="font-inter text-[13px] font-light text-pearl/75 max-w-[300px] leading-relaxed mt-2.5">
                Ethically grown, IGI &amp; GIA certified lab-diamond fine
                jewelry crafted in solid 14K, 18K Gold &amp; 950 Platinum.
              </p>
            </div>

            {/* VIP Newsletter Box */}
            <div className="max-w-[340px]">
              <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1.8px] text-pure-white mb-2">
                Join Our Private Circle
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2.5 bg-velvet-noir border border-pure-white/35 px-4 py-3 rounded-sm text-[12.5px] font-inter text-pure-white">
                  <Check className="w-4 h-4 text-pure-white shrink-0" />
                  <span>
                    Welcome to {BRAND_CONFIG.name}! Check your inbox soon.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex items-stretch">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address for VIP updates
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError("");
                      }}
                      placeholder="Enter email for private releases"
                      className="flex-1 min-w-0 bg-velvet-noir border border-pure-white/25 focus:border-pure-white px-3.5 py-2.5 text-[13px] font-inter text-pure-white placeholder-pearl/50 focus:outline-none rounded-l-sm transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={isSubscribing}
                      className="px-4 bg-pure-white hover:bg-pearl text-plum-noir font-inter font-semibold text-[11px] uppercase tracking-[1.5px] transition-colors rounded-r-sm shrink-0 disabled:opacity-70"
                    >
                      {isSubscribing ? "..." : "Join"}
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="font-inter text-[11.5px] text-pearl/90">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="/connect"
                prefetch={false}
                aria-label="Instagram & Social Channels"
                className="w-9 h-9 rounded-full border border-pure-white/20 hover:border-pure-white hover:text-pure-white flex items-center justify-center text-pearl/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </Link>
              <Link
                href="/connect"
                prefetch={false}
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full border border-pure-white/20 hover:border-pure-white hover:text-pure-white flex items-center justify-center text-pearl/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.24 2C6.98 2 2.75 6.22 2.75 11.49c0 4.04 2.5 7.51 6.06 8.92-.08-.75-.15-1.9.03-2.72l1.6-6.79s-.4-.82-.4-2.02c0-1.9 1.1-3.31 2.47-3.31 1.16 0 1.72.87 1.72 1.92 0 1.17-.74 2.92-1.13 4.54-.32 1.36.68 2.47 2.02 2.47 2.43 0 4.3-2.56 4.3-6.25 0-3.27-2.35-5.55-5.7-5.55-3.89 0-6.17 2.92-6.17 5.93 0 1.17.45 2.43 1.02 3.12.11.13.13.25.09.4l-.38 1.55c-.06.26-.2.32-.47.2-1.77-.82-2.88-3.41-2.88-5.49 0-4.47 3.25-8.58 9.37-8.58 4.92 0 8.74 3.51 8.74 8.19 0 4.89-3.08 8.83-7.36 8.83-1.44 0-2.79-.75-3.25-1.63l-.88 3.37c-.32 1.23-1.18 2.77-1.76 3.71A9.74 9.74 0 0 0 12.25 22c5.27 0 9.5-4.23 9.5-9.5C21.75 6.22 17.51 2 12.24 2z" />
                </svg>
              </Link>
              <Link
                href="/connect"
                prefetch={false}
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-pure-white/20 hover:border-pure-white hover:text-pure-white flex items-center justify-center text-pearl/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </Link>
              <Link
                href="/connect"
                prefetch={false}
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-pure-white/20 hover:border-pure-white hover:text-pure-white flex items-center justify-center text-pearl/80 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-pure-white/20 hover:border-pure-white hover:text-pure-white flex items-center justify-center text-pearl/80 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Shop */}
          <div className="border-t border-pure-white/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsShopFooterOpen(!isShopFooterOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-pure-white uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Shop</span>
              <ChevronDown
                className={`w-4 h-4 text-pure-white transition-transform duration-300 ${
                  isShopFooterOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-pure-white uppercase mb-5 font-semibold">
              Shop
            </h3>
            <ul
              className={`space-y-2.5 ${isShopFooterOpen ? "block pb-2" : "hidden"} md:block`}
            >
              <li>
                <Link href="/shop" className={footerLinkClass}>
                  All Fine Jewelry
                </Link>
              </li>
              <li>
                <Link href="/shop?category=rings" className={footerLinkClass}>
                  Engagement Rings
                </Link>
              </li>
              <li>
                <Link href="/shop?category=sets" className={footerLinkClass}>
                  Bridal Ring Sets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=earrings" className={footerLinkClass}>
                  Diamond Earrings
                </Link>
              </li>
              <li>
                <Link href="/shop?category=necklaces" className={footerLinkClass}>
                  Necklaces
                </Link>
              </li>
              <li>
                <Link href="/shop?category=pendants" className={footerLinkClass}>
                  Pendants
                </Link>
              </li>
              <li>
                <Link href="/shop?category=bracelets" className={footerLinkClass}>
                  Tennis Bracelets
                </Link>
              </li>
              <li>
                <Link href="/custom-order" className={footerLinkClass}>
                  Custom Design
                </Link>
              </li>
              <li>
                <Link href="/offers" className={footerLinkClass}>
                  Limited Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Customer Care */}
          <div className="border-t border-pure-white/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsHelpFooterOpen(!isHelpFooterOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-pure-white uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Customer Care</span>
              <ChevronDown
                className={`w-4 h-4 text-pure-white transition-transform duration-300 ${
                  isHelpFooterOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-pure-white uppercase mb-5 font-semibold">
              Customer Care
            </h3>
            <ul
              className={`space-y-2.5 ${isHelpFooterOpen ? "block pb-2" : "hidden"} md:block`}
            >
              <li>
                <Link href="/track-order" className={footerLinkClass}>
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/shipping-warranty" className={footerLinkClass}>
                  Shipping &amp; Lifetime Warranty
                </Link>
              </li>
              <li>
                <Link href="/return-refund-policy" className={footerLinkClass}>
                  30-Day Free Returns
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className={footerLinkClass}>
                  US &amp; CA Ring Size Guide
                </Link>
              </li>
              <li>
                <Link href="/care" className={footerLinkClass}>
                  Jewelry Care
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className={footerLinkClass}>
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/faq" className={footerLinkClass}>
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Discover */}
          <div className="border-t border-pure-white/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsLearnFooterOpen(!isLearnFooterOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-pure-white uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Discover</span>
              <ChevronDown
                className={`w-4 h-4 text-pure-white transition-transform duration-300 ${
                  isLearnFooterOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-pure-white uppercase mb-5 font-semibold">
              Discover
            </h3>
            <ul
              className={`space-y-2.5 ${isLearnFooterOpen ? "block pb-2" : "hidden"} md:block`}
            >
              <li>
                <Link href="/about" className={footerLinkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/why-lab-grown" className={footerLinkClass}>
                  Why Lab-Grown
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className={footerLinkClass}>
                  Our Craft
                </Link>
              </li>
              <li>
                <Link href="/learn" className={footerLinkClass}>
                  Diamond &amp; Metal Guide
                </Link>
              </li>
              <li>
                <Link href="/certificate" className={footerLinkClass}>
                  IGI &amp; GIA Reports
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Client Concierge */}
          <div className="border-t border-pure-white/15 md:border-none pt-4 md:pt-0">
            <button
              type="button"
              onClick={() => setIsConciergeOpen(!isConciergeOpen)}
              className="md:hidden w-full flex justify-between items-center font-serif text-[14px] tracking-widest text-pure-white uppercase mb-3 font-medium focus:outline-none"
            >
              <span>Client Concierge</span>
              <ChevronDown
                className={`w-4 h-4 text-pure-white transition-transform duration-300 ${
                  isConciergeOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3 className="hidden md:block font-inter text-[11px] tracking-[2px] text-pure-white uppercase mb-5 font-semibold">
              Client Concierge
            </h3>
            <div
              className={`space-y-3 ${isConciergeOpen ? "block pb-2" : "hidden"} md:block`}
            >
              <a
                href={`mailto:${BRAND_CONFIG.contact.email}`}
                className="flex items-center gap-2.5 text-[13px] font-inter font-light text-pearl/80 hover:text-pure-white transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-pure-white shrink-0" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[13px] font-inter font-light text-pearl/80 hover:text-pure-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-pure-white shrink-0" />
                <span>WhatsApp Concierge</span>
              </a>

              <div className="flex items-start gap-2.5 text-[12.5px] font-inter font-light text-pearl/70 leading-relaxed">
                <Clock className="w-3.5 h-3.5 text-pure-white shrink-0 mt-0.5" />
                <span>Mon&ndash;Sat, 9 AM &ndash; 6 PM EST &bull; Replies &lt; 24 hrs</span>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[11px] font-inter font-medium uppercase tracking-[1.5px] text-pure-white hover:text-pearl/75 transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/connect"
                  prefetch={false}
                  className="text-[11px] font-inter font-medium uppercase tracking-[1.5px] text-pearl/70 hover:text-pure-white transition-colors"
                >
                  Social Hub
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Payment Badges, Copyright & Legal Bar */}
        <div className="border-t border-pure-white/15 pt-7 flex flex-col xl:flex-row justify-between items-center gap-5">
          <div className="flex flex-col space-y-1.5 items-center xl:items-start text-center xl:text-left">
            <div className="text-[11px] font-inter font-medium tracking-[1.6px] text-pearl/75 uppercase">
              &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. Handcrafted
              Everyday Luxury. All rights reserved.
            </div>
            <div className="text-[12px] font-inter font-light text-pure-white/90">
              Complimentary Insured USA &amp; Canada Shipping &bull; 30-Day Free
              Returns &bull; IGI &amp; GIA Certified
            </div>
          </div>

          {/* Payment & Insured Express Pills */}
          <div className="flex flex-wrap xl:flex-nowrap items-center justify-center gap-1.5">
            {PAYMENT_BADGES.map((badge) => (
              <span
                key={badge}
                className="px-2 py-1 rounded-xs bg-velvet-noir border border-pure-white/15 font-inter text-[9.5px] font-medium tracking-[1px] text-pearl/85 whitespace-nowrap"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap xl:flex-nowrap justify-center gap-x-4 gap-y-2 shrink-0">
            <Link
              href="/terms-and-conditions"
              className="text-[10px] font-inter font-light text-pearl/70 hover:text-pure-white transition-colors uppercase tracking-[1.3px] whitespace-nowrap"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/return-refund-policy"
              className="text-[10px] font-inter font-light text-pearl/70 hover:text-pure-white transition-colors uppercase tracking-[1.3px] whitespace-nowrap"
            >
              Return Policy
            </Link>
            <Link
              href="/privacy-policy"
              className="text-[10px] font-inter font-light text-pearl/70 hover:text-pure-white transition-colors uppercase tracking-[1.3px] whitespace-nowrap"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
