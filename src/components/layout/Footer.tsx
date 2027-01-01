import Link from "next/link";
import { MessageCircle, ShieldCheck, Globe2 } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SHOP_LINKS = [
  { label: "All Jewelry", href: "/shop" },
  { label: "Engagement Rings", href: "/shop?category=Rings" },
  { label: "Earrings", href: "/shop?category=Earrings" },
  { label: "Necklaces & Pendants", href: "/shop?category=Necklaces" },
  { label: "Bracelets", href: "/shop?category=Bracelets" },
  { label: "Custom Order", href: "/custom-order" },
];

const ATELIER_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Our Craft", href: "/our-craft" },
  { label: "Why Lab-Grown", href: "/why-lab-grown" },
  { label: "Diamond Education", href: "/learn" },
  { label: "Certificates", href: "/certificate" },
];

const CARE_LINKS = [
  { label: "Track Your Order", href: "/track-order" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Jewelry Care", href: "/care" },
  { label: "Shipping & Warranty", href: "/shipping-warranty" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-velvet-noir text-pure-white px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-16 pt-14 sm:pt-16 pb-10">
      <div className="max-w-[1680px] mx-auto">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-5">
            <Link
              href="/"
              className="inline-block font-serif text-3xl font-medium tracking-[0.08em] text-pure-white"
            >
              {BRAND_CONFIG.name}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-pure-white/70">
              {BRAND_CONFIG.description}
            </p>
            <div className="flex flex-col gap-2.5 text-xs text-pure-white/80">
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-pure-white/70" />
                United States (USD) &amp; Canada (CAD)
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-pure-white/70" />
                IGI &amp; GIA Certified · Insured Express Delivery
              </span>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 border border-pure-white/30 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-pure-white hover:text-velvet-noir transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pure-white/60 mb-4">
              Collection
            </h3>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pure-white/80 hover:text-pure-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pure-white/60 mb-4">
              Atelier
            </h3>
            <ul className="space-y-2.5">
              {ATELIER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pure-white/80 hover:text-pure-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Care */}
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-pure-white/60 mb-4">
              Client Care
            </h3>
            <ul className="space-y-2.5">
              {CARE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pure-white/80 hover:text-pure-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-pure-white/15 pt-8 text-xs text-pure-white/60 sm:flex-row">
          <p>
            &copy; {year} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-pure-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-pure-white transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/return-refund-policy"
              className="hover:text-pure-white transition-colors"
            >
              Returns &amp; Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
