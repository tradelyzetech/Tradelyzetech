"use client";

import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";

const MARQUEE_MESSAGES = [
  "Complimentary Insured Express Shipping to USA & Canada on Orders Over $500",
  "IGI & GIA Certified Lab-Grown Diamonds · Laser-Inscribed Authenticity",
  "Country-Wise USD & CAD Checkout · Cashfree & PayPal Protected",
  "30-Day Returns & Lifetime Atelier Care on Every Piece",
];

export function AnnouncementBanner() {
  const repeated = [...MARQUEE_MESSAGES, ...MARQUEE_MESSAGES];

  return (
    <div
      role="region"
      aria-label={`${BRAND_CONFIG.name} announcements`}
      className="relative w-full overflow-hidden bg-plum-noir text-pure-white py-2.5 select-none"
    >
      <div className="animate-announcement-marquee flex items-center gap-12 whitespace-nowrap">
        {repeated.map((msg, idx) => (
          <Link
            key={`${idx}-${msg.slice(0, 12)}`}
            href="/shop"
            className="inline-flex items-center gap-12 text-[10.5px] font-medium uppercase tracking-[0.22em] text-pure-white/95 hover:text-pure-white transition-opacity"
          >
            <span>{msg}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-pure-white/50" />
          </Link>
        ))}
      </div>
    </div>
  );
}
