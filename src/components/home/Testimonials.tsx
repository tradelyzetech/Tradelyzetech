"use client";

import { useState, type TouchEvent } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Truck,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Ruler,
  FileCheck2,
  MessageSquare,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";

interface TestimonialItem {
  initials: string;
  name: string;
  location: string;
  occasion: string;
  score: string;
  text: string;
  piece: string;
  href: string;
  ctaLabel: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: "SM",
    name: "Sophia M.",
    location: "New York, NY",
    occasion: "Anniversary",
    score: "5.0 / 5.0",
    text: "I ordered the 14K White Gold Oval Solitaire for our anniversary and wear it every single day. The diamond fire is unreal in sunlight, and the velvet presentation box felt truly Fifth Avenue luxury.",
    piece: "Classic Oval Solitaire Ring · 14K White Gold",
    href: "/shop/classic-oval-solitaire-ring",
    ctaLabel: "View Piece",
  },
  {
    initials: "HR",
    name: "Hannah R.",
    location: "Toronto, ON",
    occasion: "Engagement",
    score: "5.0 / 5.0",
    text: `I compared several online jewelers before choosing ${BRAND_CONFIG.name}. Our IGI-certified radiant hidden halo gave us nearly double the carat size within budget, with effortless insured delivery to Canada.`,
    piece: "Radiant Hidden Halo Engagement Ring · 14K Yellow Gold",
    href: "/shop/radiant-hidden-halo-ring",
    ctaLabel: "View Piece",
  },
  {
    initials: "CT",
    name: "Claire T.",
    location: "Los Angeles, CA",
    occasion: "Everyday Fine",
    score: "5.0 / 5.0",
    text: "Fast insured delivery to California, luminous packaging, and zero compromise on sparkle. I've collected fine jewelry for years and these three-prong diamond studs never leave my ears.",
    piece: "Three-Prong Diamond Stud Earrings",
    href: "/shop/three-prong-diamond-studs",
    ctaLabel: "View Piece",
  },
  {
    initials: "RD",
    name: "Rachel D.",
    location: "Chicago, IL",
    occasion: "Custom Bespoke",
    score: "5.0 / 5.0",
    text: "Working with their concierge on a custom three-stone setting was seamless from CAD sketches to final IGI certification. They matched my exact US ring size and kept me updated at every stage.",
    piece: "Bespoke Oval Three-Stone · Custom Design",
    href: "/custom-order",
    ctaLabel: "Design Yours",
  },
  {
    initials: "MK",
    name: "Madison K.",
    location: "Vancouver, BC",
    occasion: "Bridal Set",
    score: "5.0 / 5.0",
    text: "The cathedral engagement ring and micro-pavé band sit completely flush together. Knowing our diamonds are conflict-free, laser-inscribed, and crafted in recycled 14K gold made the moment even sweeter.",
    piece: "Signature Bridal Diamond Suite",
    href: "/shop/signature-bridal-diamond-suite",
    ctaLabel: "View Piece",
  },
  {
    initials: "LP",
    name: "Lauren P.",
    location: "Miami, FL",
    occasion: "Milestone Gift",
    score: "5.0 / 5.0",
    text: "Bought the tennis bracelet for a milestone birthday and the fluidity on the wrist is gorgeous. Every diamond catches light cleanly without flipping, and insured doorstep delivery required my signature.",
    piece: "Four-Prong Tennis Bracelet",
    href: "/shop/four-prong-tennis-bracelet",
    ctaLabel: "View Piece",
  },
];

const ATELIER_GUIDES = [
  {
    icon: FileCheck2,
    eyebrow: "Certificate Verification",
    title: "IGI & GIA Report Walkthrough",
    description:
      "Inspect grading anatomy and verify your laser girdle number.",
    href: "/certificate",
  },
  {
    icon: Ruler,
    eyebrow: "Interactive Fit Tool",
    title: "US & CA Ring Sizing",
    description:
      "Match exact millimeter ring sizes and collarbone chain lengths.",
    href: "/size-guide",
  },
  {
    icon: MessageSquare,
    eyebrow: "Private Concierge",
    title: "Styling & Lifetime Care",
    description:
      "Speak with a jewelry specialist or explore home cleaning care.",
    href: "/contact",
  },
] as const;

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="bg-pearl border border-border-pearl p-7 sm:p-8 flex flex-col justify-between shadow-[0_2px_18px_rgba(22,8,18,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-plum-noir/60 hover:shadow-[0_12px_30px_rgba(35,15,29,0.07)]">
      <div>
        {/* Top Row: Verified Score & Occasion Pill */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="inline-flex items-center gap-1.5 font-inter text-[11px] font-semibold tracking-[1px] text-plum-noir">
            <ShieldCheck className="w-3.5 h-3.5 text-plum-noir" />
            <span>{item.score}</span>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 bg-pure-white border border-border-pearl font-inter font-medium text-[10px] tracking-[1.4px] uppercase text-muted">
            {item.occasion}
          </span>
        </div>

        {/* Review Quote */}
        <p className="font-cormorant italic text-[19px] sm:text-[20px] text-ink leading-[1.65] mb-6">
          &ldquo;{item.text}&rdquo;
        </p>
      </div>

      <div>
        {/* Reviewer Identity Row */}
        <div className="flex items-center gap-3.5 mb-5">
          <div
            className="w-10 h-10 rounded-full bg-plum-noir border border-pure-white/30 flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <span className="font-cormorant font-semibold text-[15px] tracking-[0.8px] text-pure-white">
              {item.initials}
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-inter font-medium text-[14px] text-ink">
                {item.name}
              </h3>
              <span className="font-inter font-medium text-[10px] tracking-[0.8px] uppercase text-plum-noir">
                Verified Collector
              </span>
            </div>
            <p className="font-inter font-light text-[12px] text-muted mt-0.5">
              {item.location}
            </p>
          </div>
        </div>

        {/* Purchased Piece Footer */}
        <div className="border-t border-border-pearl pt-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-muted">
              Purchased Piece
            </span>
            <p className="font-inter font-medium text-[12px] text-ink truncate mt-0.5">
              {item.piece}
            </p>
          </div>
          <Link
            href={item.href}
            className="inline-flex items-center gap-1 shrink-0 font-inter font-medium text-[11px] uppercase tracking-[1.2px] text-plum-noir hover:text-velvet-noir transition-colors py-1"
          >
            {item.ctaLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  const [desktopPage, setDesktopPage] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const totalDesktopPages = Math.ceil(TESTIMONIALS.length / 3);
  const visibleDesktopItems = TESTIMONIALS.slice(
    desktopPage * 3,
    desktopPage * 3 + 3
  );

  const handlePrevDesktop = () => {
    setDesktopPage((prev) => (prev === 0 ? totalDesktopPages - 1 : prev - 1));
  };

  const handleNextDesktop = () => {
    setDesktopPage((prev) => (prev === totalDesktopPages - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;

    if (distance > minSwipeDistance && mobileIndex < TESTIMONIALS.length - 1) {
      setMobileIndex((prev) => prev + 1);
    }
    if (distance < -minSwipeDistance && mobileIndex > 0) {
      setMobileIndex((prev) => prev - 1);
    }
  };

  return (
    <>
      <section
        id="testimonials"
        className="w-full bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 select-none"
      >
        <div className="w-full">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-3">
                <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
                Verified US &amp; CA Collectors
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-tight">
                Stories of Everyday Luxury
              </h2>
            </div>

            {/* Trust Proof Pill */}
            <div className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 bg-pearl border border-border-pearl px-5 py-3 self-start lg:self-auto">
              <div className="flex items-center gap-1.5 font-inter font-medium text-[12px] text-plum-noir">
                <ShieldCheck className="w-4 h-4 text-plum-noir" />
                <span>4.9 / 5.0 Client Rating</span>
              </div>
              <span
                className="hidden sm:inline-block w-[1px] h-3.5 bg-border-pearl"
                aria-hidden="true"
              />
              <div className="flex items-center gap-1.5 font-inter text-[12px] text-ink">
                <Award className="w-3.5 h-3.5 text-plum-noir" />
                <span>IGI &amp; GIA Certified</span>
              </div>
              <span
                className="hidden sm:inline-block w-[1px] h-3.5 bg-border-pearl"
                aria-hidden="true"
              />
              <div className="flex items-center gap-1.5 font-inter text-[12px] text-ink">
                <Truck className="w-3.5 h-3.5 text-plum-noir" />
                <span>Insured Express Delivery</span>
              </div>
            </div>
          </div>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center justify-between mb-6">
            <p className="font-inter text-[11.5px] tracking-[0.9px] uppercase text-muted">
              Showing {desktopPage * 3 + 1}–
              {Math.min(desktopPage * 3 + 3, TESTIMONIALS.length)} of{" "}
              {TESTIMONIALS.length} Collector Stories
            </p>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 mr-1">
                {Array.from({ length: totalDesktopPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setDesktopPage(idx)}
                    aria-label={`View collector stories page ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      desktopPage === idx
                        ? "w-6 bg-plum-noir"
                        : "w-2 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handlePrevDesktop}
                aria-label="Previous collector reviews"
                className="w-9 h-9 border border-border-pearl bg-pure-white text-ink flex items-center justify-center hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextDesktop}
                aria-label="Next collector reviews"
                className="w-9 h-9 border border-border-pearl bg-pure-white text-ink flex items-center justify-center hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-7 lg:gap-8">
            {visibleDesktopItems.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </div>

          {/* Mobile Carousel */}
          <div
            className="md:hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <TestimonialCard item={TESTIMONIALS[mobileIndex]} />
            <div className="flex items-center justify-between mt-6 px-1">
              <button
                type="button"
                onClick={() =>
                  setMobileIndex((prev) =>
                    prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
                  )
                }
                aria-label="Previous review"
                className="w-9 h-9 border border-border-pearl bg-pure-white text-ink flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setMobileIndex(idx)}
                    aria-label={`Show review ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      mobileIndex === idx ? "w-5 bg-plum-noir" : "w-1.5 bg-ink/20"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setMobileIndex((prev) =>
                    prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
                  )
                }
                aria-label="Next review"
                className="w-9 h-9 border border-border-pearl bg-pure-white text-ink flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Footer Atelier Guide & Concierge Band */}
      <section className="w-full bg-pearl border-t border-border-pearl py-12 md:py-14 px-4 sm:px-6 lg:px-8 select-none">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {ATELIER_GUIDES.map((guide) => {
            const Icon = guide.icon;
            return (
              <Link
                key={guide.href}
                href={guide.href}
                className="group bg-pure-white border border-border-pearl hover:border-plum-noir p-6 flex items-start justify-between gap-4 transition-all duration-300 hover:shadow-[0_12px_28px_rgba(35,15,29,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-plum-noir text-pure-white flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 stroke-[1.6]" />
                  </div>
                  <div>
                    <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir">
                      {guide.eyebrow}
                    </span>
                    <h3 className="font-cormorant text-[23px] text-ink group-hover:text-plum-noir leading-snug mt-0.5 transition-colors">
                      {guide.title}
                    </h3>
                    <p className="font-inter font-light text-[12.5px] text-muted mt-1">
                      {guide.description}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-plum-noir shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
