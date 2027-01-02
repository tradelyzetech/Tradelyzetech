"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Gem, ShieldCheck, Compass } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";

const PROOF_STRIP = [
  { figure: "100%", label: "IGI & GIA Graded Diamonds" },
  { figure: "DEF–F / VS+", label: "Top-Tier Cut & Color Spec" },
  { figure: "14K & 18K", label: "Recycled Solid Gold & 950 Platinum" },
  { figure: "Insured Express", label: "USA & Canada Delivery · 30-Day Returns" },
];

const CRAFT_STAGES = [
  {
    num: "01",
    title: "Carbon Synthesis",
    tag: "Above-Ground Growth",
    summary:
      "Pure diamond crystals are grown via controlled CVD & HPHT chambers — atomically, optically, and physically identical to mined diamonds (10/10 Mohs hardness).",
    metric: "100% Real Carbon Lattice",
    image: EDITORIAL_MEDIA.whyDiamondMacro,
    alt: "Macro optical fire of a precision-cut lab-grown diamond",
  },
  {
    num: "02",
    title: "Cutting & Certification",
    tag: "Master Faceting",
    summary:
      "Master diamond cutters facet every stone for maximum light return before independent IGI or GIA gemologists laser-inscribe the girdle with its report number.",
    metric: "Laser-Inscribed IGI / GIA Report",
    image: EDITORIAL_MEDIA.certGirdleLoupe,
    alt: "Gemologist inspecting laser girdle inscription through a precision loupe",
  },
  {
    num: "03",
    title: "Solid Gold Casting",
    tag: "Recycled Precious Metal",
    summary:
      "Your band, basket, and prongs are cast to order in hallmarked solid recycled 14K Gold, 18K Gold, or 950 Platinum — never plated brass or hollow shell structures.",
    metric: "Made-to-Order US / CA Sizing (3–10)",
    image: EDITORIAL_MEDIA.craftGoldsmithBench,
    alt: "Goldsmith crafting a solid gold engagement mounting at the workbench",
  },
  {
    num: "04",
    title: "10x Loupe Audit",
    tag: "Final Quality Sign-Off",
    summary:
      "Every claw seat, micro-pavé collar, and tennis clasp is verified under 10x magnification before velvet presentation boxing and insured express courier delivery.",
    metric: "Insured North American Arrival",
    image: EDITORIAL_MEDIA.aboutAtelierStory,
    alt: "Master atelier workbench with finished oval diamond solitaire and loupe",
  },
];

const STANDARDS = [
  {
    num: "01",
    title: "Atomically Real Diamonds",
    description:
      "Grown above ground with identical optical fire, brilliance, and hardness to mined stones — paired with an independent laser-inscribed IGI or GIA grading report.",
  },
  {
    num: "02",
    title: "Solid Precious Metals Only",
    description:
      "Every band, post, and clasp is crafted from hallmarked solid recycled 14K Gold, 18K Gold, or 950 Platinum built to wear every day without tarnishing or peeling.",
  },
  {
    num: "03",
    title: "Inspected at 10x Magnification",
    description:
      "From fluid shared-prong tennis bracelets to flush-sitting bridal sets, master setters verify stone seat alignment and metal mirror polish before dispatch.",
  },
  {
    num: "04",
    title: "Direct US & CA Collector Concierge",
    description:
      "Skip traditional mall markups. Receive guided ring sizing, bespoke CAD previews, complimentary insured express signature shipping, and easy 30-day returns.",
  },
];

export default function AboutExperience() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = CRAFT_STAGES[activeStageIdx] || CRAFT_STAGES[0];

  return (
    <>
      {/* 1. Full-Width Cool Pearl Dual-Image Editorial Masthead */}
      <section className="w-full bg-pearl border-b border-border-pearl py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 bg-plum-noir border border-pure-white/25 px-3.5 py-1.5 mb-5">
              <span
                className="w-1.5 h-1.5 rounded-full bg-pure-white"
                aria-hidden="true"
              />
              <span className="font-inter font-medium text-[10.5px] tracking-[2.2px] uppercase text-pure-white">
                {BRAND_CONFIG.name} &bull; Fine Jewelry House
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[54px] lg:text-[62px] text-ink leading-[1.05] tracking-tight">
              Fine Diamonds,
              <span className="block italic text-plum-noir">
                Reimagined for Today.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-muted leading-[1.8] mt-5 max-w-2xl">
              We craft IGI and GIA-certified lab-grown diamond engagement rings
              and everyday fine jewelry in solid 14K &amp; 18K gold — connecting
              collectors across the United States &amp; Canada directly with
              master diamond cutters, minus the traditional showroom markup.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11.5px] tracking-[1.8px] uppercase px-7 py-4 transition-colors"
              >
                <span>Explore Fine Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5 text-pure-white" />
              </Link>
              <a
                href="#atelier-journey"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11.5px] tracking-[1.6px] uppercase text-ink hover:text-plum-noir transition-colors py-2 border-b border-ink/40 hover:border-plum-noir"
              >
                Explore 4-Stage Craft Journey
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Dual Lookbook Composition */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <div className="relative sm:pl-6 lg:pl-8">
              <div className="relative aspect-[4/3] sm:aspect-[5/4] max-h-[560px] w-full overflow-hidden border border-plum-noir/25 bg-velvet-noir">
                <MediaImage
                  src={EDITORIAL_MEDIA.aboutWear}
                  alt="Editorial lookbook featuring oval lab-grown diamond solitaire ring, eternity band, and 14K gold tennis bracelet"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  transformWidth={1100}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet-noir/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 bg-pure-white/95 backdrop-blur-sm border border-border-pearl px-4 py-2.5">
                  <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-plum-noir font-semibold">
                    Modern Collector Edit
                  </p>
                  <p className="font-cormorant italic text-[17px] text-ink mt-0.5">
                    14K Solid Gold &bull; IGI &amp; GIA Certified
                  </p>
                </div>
              </div>

              {/* Secondary Inset Craft Close-Up */}
              <div className="hidden sm:block sm:w-[38%] sm:absolute sm:-bottom-6 sm:left-0 bg-plum-noir border border-pure-white/30 p-2 shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <MediaImage
                    src={EDITORIAL_MEDIA.craftSettingMacro}
                    alt="Microscope setting precision on solid gold diamond prongs"
                    fill
                    sizes="280px"
                    transformWidth={520}
                    className="object-cover"
                  />
                </div>
                <p className="font-inter text-[9.5px] uppercase tracking-[1.5px] text-pure-white text-center pt-2 pb-0.5">
                  Hand-Set Architecture
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Plum Noir Proof Strip */}
      <section className="w-full bg-plum-noir text-pure-white border-b border-pure-white/20 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-pure-white/15">
          {PROOF_STRIP.map((item) => (
            <div key={item.figure} className="px-4 py-6 sm:px-6 lg:py-7 text-left">
              <p className="font-cormorant text-[28px] sm:text-[34px] font-normal text-pure-white leading-none">
                {item.figure}
              </p>
              <p className="font-inter font-light text-[12px] tracking-[0.4px] text-pearl/85 mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Full-Width Velvet Noir Origin & Interactive 4-Stage Craft Journey */}
      <section
        id="atelier-journey"
        className="w-full bg-velvet-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-pure-white/15"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Synced Photography Stage */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden border border-pure-white/25 bg-plum-noir">
              {CRAFT_STAGES.map((stage, idx) => (
                <MediaImage
                  key={stage.num}
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  transformWidth={900}
                  className={`object-cover transition-all duration-700 ${
                    idx === activeStageIdx
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-105 z-0 pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-velvet-noir/85 via-transparent to-transparent z-10 pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 bg-plum-noir/95 backdrop-blur-sm border border-pure-white/30 px-4 py-3">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-pearl/80 block">
                    Stage {currentStage.num} &bull; {currentStage.tag}
                  </span>
                  <span className="font-cormorant text-[22px] text-pure-white leading-tight">
                    {currentStage.metric}
                  </span>
                </div>
                <Gem className="w-5 h-5 text-pure-white shrink-0" />
              </div>
            </div>
          </div>

          {/* Right Origin Narrative + Clickable 4-Stage Switcher + Markup Comparison */}
          <div className="lg:col-span-7">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl/80 block mb-3">
              Origin &amp; Interactive Studio Process
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[46px] text-pure-white leading-[1.08]">
              Cut at the Source.
              <span className="block italic text-pearl">
                Delivered Direct Across USA &amp; Canada.
              </span>
            </h2>

            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-pearl/80 leading-[1.78] mt-4">
              Most luxury jewelry passes through brokers, wholesalers, importers,
              and mall leases before ever touching your hand. Our studio casts
              solid 14K/18K gold mountings directly beside master diamond cutters
              and ships insured across North America — giving collectors larger
              carat presence and certified clarity at honest studio pricing.
            </p>

            {/* Interactive 4-Stage Tab Selector */}
            <div className="mt-7">
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4"
                role="tablist"
                aria-label="Atelier craft stages"
              >
                {CRAFT_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={stage.num}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStageIdx(idx)}
                      className={`p-3 text-left border transition-colors ${
                        active
                          ? "bg-plum-noir border-pure-white text-pure-white"
                          : "bg-pure-white/[0.04] border-pure-white/15 text-pearl/75 hover:border-pure-white/50"
                      }`}
                    >
                      <span
                        className={`font-cormorant text-[18px] block leading-none mb-1 ${
                          active ? "text-pure-white" : "text-pearl/60"
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span className="font-inter text-[11px] font-medium uppercase tracking-[1px] block truncate">
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-plum-noir/70 border border-pure-white/15 p-5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="font-cormorant text-[25px] text-pure-white font-normal">
                    {currentStage.num}. {currentStage.title}
                  </h3>
                  <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-pearl/80">
                    {currentStage.tag}
                  </span>
                </div>
                <p className="font-inter font-light text-[13.5px] text-pearl/80 leading-[1.7]">
                  {currentStage.summary}
                </p>
              </div>
            </div>

            {/* Markup Comparison Ledger */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-pure-white/[0.03] border border-pure-white/15 p-5">
                <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-pearl/65 mb-1.5">
                  Traditional Retail Chain
                </p>
                <p className="font-cormorant text-[22px] text-pearl mb-1.5">
                  4–5 Middlemen Markups
                </p>
                <p className="font-inter font-light text-[12px] text-pearl/70 leading-relaxed">
                  Brokers, showroom leases, and tiered retail margins inflate
                  prices without improving diamond quality.
                </p>
              </div>

              <div className="bg-plum-noir border border-pure-white/35 p-5">
                <p className="font-inter text-[10px] tracking-[1.8px] uppercase text-pure-white/90 mb-1.5">
                  {BRAND_CONFIG.name} Direct
                </p>
                <p className="font-cormorant text-[22px] text-pure-white mb-1.5">
                  Atelier-to-Collector Direct
                </p>
                <p className="font-inter font-light text-[12px] text-pearl/85 leading-relaxed">
                  IGI-certified DEF/VS+ lab diamonds set at our master bench and
                  delivered insured across the USA &amp; Canada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Pure White Craftsmanship Benchmarks */}
      <section className="w-full bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-3">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Craftsmanship Benchmarks
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-[1.1]">
              The Details Collectors Notice First.
            </h2>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-muted leading-[1.78] mt-4">
              Every mounting balances effortless comfort with fine-jewelry
              precision — engineered to stack cleanly, hold light smoothly, and
              stay luminous decade after decade.
            </p>

            <div className="mt-6 pt-5 border-t border-border-pearl space-y-2.5">
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-ink">
                <Check className="w-4 h-4 text-plum-noir shrink-0" />
                <span>Independent IGI &amp; GIA Laser Inscription</span>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-ink">
                <Check className="w-4 h-4 text-plum-noir shrink-0" />
                <span>Complimentary Signature Insured Express Shipping</span>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-ink">
                <Check className="w-4 h-4 text-plum-noir shrink-0" />
                <span>Complimentary 30-Day US &amp; CA Returns &amp; Warranty</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 mt-7">
              <Link
                href="/certificate"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-plum-noir hover:text-velvet-noir border-b border-plum-noir/40 pb-1 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Certification Standards
              </Link>
              <Link
                href="/our-craft"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-ink hover:text-plum-noir border-b border-ink/30 pb-1 transition-colors"
              >
                Our Craft Studio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-border-pearl">
            {STANDARDS.map((item) => (
              <div
                key={item.num}
                className="p-7 sm:p-10 border-r border-b border-border-pearl bg-pure-white hover:bg-pearl transition-colors"
              >
                <span className="font-cormorant italic text-[30px] text-plum-noir leading-none block mb-3.5">
                  {item.num}
                </span>
                <h3 className="font-cormorant text-[26px] text-ink font-normal mb-2.5">
                  {item.title}
                </h3>
                <p className="font-inter font-light text-[14px] text-muted leading-[1.75]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Full-Width Cool Pearl Closing Atelier Suite */}
      <section className="w-full bg-pearl border-t border-border-pearl py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="w-full bg-pure-white border border-border-pearl grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-7 p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-plum-noir mb-3">
              <Compass className="w-4 h-4" />
              <span className="font-inter font-medium text-[11px] tracking-[2.2px] uppercase">
                Ready When You Are
              </span>
            </div>
            <h2 className="font-cormorant font-normal text-[32px] sm:text-[42px] text-ink leading-[1.12]">
              Designed to Be Worn Every Day &mdash; Not Locked in a Safe.
            </h2>
            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-muted leading-[1.78] mt-3.5 max-w-2xl">
              Browse ready-to-craft solitaires, diamond studs, and tennis
              bracelets, or collaborate with our bespoke concierge on an original
              heirloom design.
            </p>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-12 bg-plum-noir text-pure-white border-t lg:border-t-0 lg:border-l border-pure-white/20 flex flex-col justify-center gap-3.5">
            <Link
              href="/shop"
              className="w-full inline-flex items-center justify-center gap-2 bg-pure-white text-plum-noir hover:bg-pearl font-inter font-medium text-[11.5px] tracking-[1.8px] uppercase px-7 py-4 transition-colors"
            >
              <span>Shop All Fine Jewelry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/custom-order"
              className="w-full inline-flex items-center justify-center border border-pure-white/40 text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11.5px] tracking-[1.8px] uppercase px-7 py-4 transition-colors"
            >
              Start a Custom Design
            </Link>
            <Link
              href="/contact"
              className="text-center font-inter text-[12px] text-pearl/80 hover:text-pure-white pt-1.5 transition-colors"
            >
              Questions on carat, cut, or sizing? Speak with our Concierge
              &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
