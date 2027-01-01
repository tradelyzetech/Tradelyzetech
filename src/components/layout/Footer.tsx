"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MessageCircle,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useCurrency } from "@/components/providers/CurrencyProvider";

const PAYMENT_BADGES = [
  "VISA",
  "MASTERCARD",
  "AMEX",
  "PAYPAL",
  "CASHFREE",
  "INSURED EXPRESS",
];

const SHOP_LINKS = [
  { label: "All Jewelry", href: "/shop" },
  { label: "Engagement Rings", href: "/shop?category=Rings" },
  { label: "Earrings", href: "/shop?category=Earrings" },
  { label: "Necklaces", href: "/shop?category=Necklaces" },
  { label: "Bracelets", href: "/shop?category=Bracelets" },
  { label: "Bridal Sets", href: "/shop?category=Sets" },
  { label: "Bespoke Custom Order", href: "/custom-order" },
];

const HELP_LINKS = [
  { label: "Track Your Order", href: "/track-order" },
  { label: "Shipping & Warranty", href: "/shipping-warranty" },
  { label: "Returns & Refunds", href: "/return-refund-policy" },
  { label: "Ring Size Guide", href: "/size-guide" },
  { label: "Jewelry Care", href: "/care" },
  { label: "FAQ", href: "/faq" },
];

const LEARN_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Craft", href: "/our-craft" },
  { label: "Why Lab-Grown", href: "/why-lab-grown" },
  { label: "Diamond Education", href: "/learn" },
  { label: "IGI & GIA Certificates", href: "/certificate" },
  { label: "Current Offers", href: "/offers" },
];

export function Footer() {
  const { country } = useCurrency();
  const [openCol, setOpenCol] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");
  const year = new Date().getFullYear();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, country }),
      });
      if (!res.ok) throw new Error("Subscription failed.");
      setSubscribed(true);
      setEmail("");
    } catch {
      setError("Unable to subscribe right now.");
    } finally {
      setSubmitting(false);
    }
  };

  const renderLinkColumn = (
    key: string,
    title: string,
    links: Array<{ label: string; href: string }>
  ) => (
    <div className="border-b border-pure-white/10 pb-4 md:border-b-0 md:pb-0">
      <button
        type="button"
        onClick={() => setOpenCol(openCol === key ? null : key)}
        className="flex w-full items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-pure-white md:cursor-default md:mb-4"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-4 w-4 md:hidden transition-transform ${
            openCol === key ? "rotate-180" : ""
          }`}
        />
      </button>
      <ul
        className={`mt-3 space-y-2.5 md:mt-0 md:block ${
          openCol === key ? "block" : "hidden"
        }`}
      >
        {links.map((lk) => (
          <li key={lk.href}>
            <Link
              href={lk.href}
              className="text-[13px] font-light text-pure-white/75 hover:text-pure-white transition-colors"
            >
              {lk.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="w-full bg-velvet-noir text-pure-white border-t border-pure-white/10 px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 pt-14 sm:pt-16 pb-10">
      <div className="max-w-[1680px] mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_1fr_1fr_1.15fr] lg:gap-6 xl:gap-10 pb-12 sm:pb-14">
          {/* Col 1: Brand + Newsletter */}
          <div className="md:col-span-2 lg:col-span-1 space-y-5">
            <div>
              <Link
                href="/"
                className="font-serif text-[22px] sm:text-[24px] tracking-[0.22em] uppercase text-pure-white inline-block"
              >
                {BRAND_CONFIG.name}
              </Link>
              <p className="mt-2.5 max-w-[320px] text-[13px] font-light leading-relaxed text-pure-white/75">
                Ethically grown, IGI &amp; GIA certified lab-diamond fine jewelry
                crafted in solid 14K, 18K Gold &amp; 950 Platinum for USA &amp;
                Canada collectors.
              </p>
            </div>

            <div className="max-w-[340px]">
              <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-pure-white/80">
                Join Our Private Circle
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2.5 border border-pure-white/25 bg-plum-noir px-4 py-3 text-[12.5px] text-pure-white">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>Welcome to {BRAND_CONFIG.name}! Watch your inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 min-w-0 border border-pure-white/25 bg-plum-noir/60 px-3.5 py-2.5 text-xs text-pure-white placeholder:text-pure-white/45 focus:border-pure-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Subscribe"
                    className="bg-pure-white px-4 py-2.5 text-velvet-noir hover:bg-pearl transition-colors disabled:opacity-60"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
              {error ? (
                <p className="mt-1.5 text-[11px] text-pure-white/80">{error}</p>
              ) : null}
            </div>
          </div>

          {renderLinkColumn("shop", "Collection", SHOP_LINKS)}
          {renderLinkColumn("help", "Client Care", HELP_LINKS)}
          {renderLinkColumn("learn", "Atelier & Guides", LEARN_LINKS)}

          {/* Col 5: Concierge */}
          <div className="space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pure-white">
              Private Concierge
            </h3>
            <ul className="space-y-3 text-[13px] font-light text-pure-white/80">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-pure-white/60 shrink-0" />
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="hover:text-pure-white truncate"
                >
                  {BRAND_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-pure-white/60 shrink-0" />
                <span>Mon – Sat · USA &amp; Canada Support</span>
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-pure-white/35 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-pure-white hover:text-velvet-noir transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp +91 8320574683</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal + Payment Badges */}
        <div className="flex flex-col gap-5 border-t border-pure-white/15 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {PAYMENT_BADGES.map((badge) => (
              <span
                key={badge}
                className="border border-pure-white/20 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-pure-white/80"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[12px] text-pure-white/65">
            <span>&copy; {year} {BRAND_CONFIG.name}</span>
            <Link href="/privacy-policy" className="hover:text-pure-white">
              Privacy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-pure-white">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-pure-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
