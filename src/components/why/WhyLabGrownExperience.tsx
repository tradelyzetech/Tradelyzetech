"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check, Award, ShieldCheck, Truck, Layers } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const COMPARISON_ROWS = [
  { metric: "Crystal Structure", lab: "100% Pure Carbon Lattice", mined: "100% Pure Carbon Lattice" },
  { metric: "Mohs Hardness", lab: "10 / 10 (Identical Durability)", mined: "10 / 10" },
  { metric: "Refractive Index & Fire", lab: "2.417 Index / 0.044 Dispersion", mined: "2.417 Index / 0.044 Dispersion" },
  { metric: "Certification", lab: "Laser-Inscribed IGI & GIA", mined: "GIA / IGI" },
  { metric: "Carat Size Per Dollar", lab: "Up to 45–50% Larger Stone", mined: "Traditional Mining Premium" },
  { metric: "Origin", lab: "Controlled CVD & HPHT Studios", mined: "Earth Excavation" },
];

const BUDGET_PRESETS_USD = [1500, 2500, 3500, 5000];

const SPEC_TABS = [
  {
    id: "diamond",
    code: "01",
    title: "Diamond Grading",
    subtitle: "Plain-English Stone Specifications",
    summary:
      "Every center stone and curated piece arrives with transparent grading specifications — never vague retail ranges or hidden inclusions.",
    facts: [
      { label: "Color Standard", value: "DEF (Colorless) to G–H" },
      { label: "Clarity Benchmark", value: "VVS2 – VS1+ Eye-Clean" },
      { label: "Cut & Symmetry", value: "Ideal / Excellent Proportions" },
      { label: "Verification", value: "Laser-Inscribed IGI / GIA Dossier" },
    ],
    icon: Award,
  },
  {
    id: "metal",
    code: "02",
    title: "Precious Metal Purity",
    subtitle: "Hallmarked Solid 14K, 18K & Platinum",
    summary:
      "Never gold-plated, never vermeil, and never hollowed out. We specify exact gold purity, band profile width, and finished metal weight before checkout.",
    facts: [
      { label: "Gold Alloys", value: "14K & 18K Yellow, White, Rose" },
      { label: "Platinum Option", value: "950 High-Density Platinum" },
      { label: "Skin Sensitivity", value: "100% Nickel-Free Craft" },
      { label: "Metal Transparency", value: "Clear Gram Weight & Stamp" },
    ],
    icon: Layers,
  },
  {
    id: "craft",
    code: "03",
    title: "Setting Architecture",
    subtitle: "Built for Everyday Comfort",
    summary:
      "Good design looks striking in a photograph; enduring design disappears comfortably onto your hand and stays balanced from morning coffee to black-tie evenings.",
    facts: [
      { label: "Prong Geometry", value: "Low-Snag Claw & Compass Tips" },
      { label: "Band Interior", value: "Comfort-Fit Contoured Inner Curve" },
      { label: "Flush Stacking", value: "Cathedral & Hidden Halo Profiles" },
      { label: "Quality Control", value: "10x Microscope Inspection" },
    ],
    icon: ShieldCheck,
  },
  {
    id: "concierge",
    code: "04",
    title: "US & CA Delivery",
    subtitle: "Clear Pricing Before & After Checkout",
    summary:
      "What you see in your bag is straightforward — complete delivery timelines, transparent USD & CAD pricing, insured express signature tracking, and dedicated human guidance.",
    facts: [
      { label: "US & CA Shipping", value: "Complimentary Insured Express" },
      { label: "Return Window", value: "30-Day Complimentary Returns" },
      { label: "Sizing Support", value: "US / CA Sizes 3 – 10 + Half Sizes" },
      { label: "Human Concierge", value: "Direct Email & WhatsApp Desk" },
    ],
    icon: Truck,
  },
];

const QUALITY_CHECKS = [
  {
    num: "01",
    title: "Microscope Prong Seat Tension",
    detail:
      "Every pavé melee diamond and center stone seat is individually checked under 10x magnification for zero rattle or snag.",
  },
  {
    num: "02",
    title: "Gallery & Mirror Finish Polish",
    detail:
      "Underside galleries, basket bridges, and clasp hinges are hand-polished cleanly — not just visible top surfaces.",
  },
  {
    num: "03",
    title: "Report-to-Girdle Verification",
    detail:
      "Our gemologists verify that your diamond's laser girdle inscription matches its physical IGI or GIA grading dossier before dispatch.",
  },
  {
    num: "04",
    title: "Everyday Proportion Check",
    detail:
      "Stud backs sit flush against the earlobe, tennis bracelets drape without flipping, and bridal bands stack cleanly together.",
  },
];

function computeCaratProjection(budgetUsd: number) {
  const minedCt = Math.max(
    0.45,
    Math.min(1.85, Number(((budgetUsd / 2600) * 0.95).toFixed(2)))
  );
  const labCt = Math.max(
    1.0,
    Math.min(3.8, Number(((budgetUsd / 1250) * 1.05).toFixed(2)))
  );

  const minedMm = Number((6.45 * Math.cbrt(minedCt)).toFixed(1));
  const labMm = Number((6.45 * Math.cbrt(labCt)).toFixed(1));

  let tierTakeaway =
    "Significant step up into crisp D–E colorless brilliance with eye-clean VVS2–VS1 clarity.";
  if (budgetUsd <= 1700) {
    tierTakeaway =
      "Doubles visual spread over mined retail — moving from understated into bold 1.25+ ct presence.";
  } else if (budgetUsd >= 3500) {
    tierTakeaway =
      "Unlocks true statement solitaire scale in solid 14K/18K gold or 950 platinum with colorless D–E grading.";
  }

  return {
    minedCt: minedCt.toFixed(2),
    labCt: labCt.toFixed(2),
    minedMm,
    labMm,
    minedQuality: budgetUsd >= 3500 ? "G Color · VS2" : "G–H Color · SI1",
    labQuality: budgetUsd >= 3000 ? "D–E Color · VVS2" : "E–F Color · VS1+",
    takeaway: tierTakeaway,
  };
}

export default function WhyLabGrownExperience() {
  const { formatFromUsd, currency } = useCurrency();
  const [budgetUsd, setBudgetUsd] = useState(2500);
  const [activeSpecId, setActiveSpecId] = useState("diamond");

  const projection = useMemo(
    () => computeCaratProjection(budgetUsd),
    [budgetUsd]
  );
  const activeSpec =
    SPEC_TABS.find((s) => s.id === activeSpecId) || SPEC_TABS[0];
  const ActiveSpecIcon = activeSpec.icon;

  const minedVisualPx = Math.round(projection.minedMm * 5.2);
  const labVisualPx = Math.round(projection.labMm * 5.2);

  return (
    <>
      {/* 1. Full-Width Cool Pearl Asymmetric Split Hero */}
      <section className="w-full bg-pearl border-b border-border-pearl py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left Narrative + Jump Pills */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 bg-plum-noir border border-pure-white/25 px-3.5 py-1.5 mb-5">
              <span
                className="w-1.5 h-1.5 rounded-full bg-pure-white"
                aria-hidden="true"
              />
              <span className="font-inter font-medium text-[10.5px] tracking-[2.2px] uppercase text-pure-white">
                Lab-Grown Diamonds &bull; {BRAND_CONFIG.name}
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[42px] sm:text-[52px] lg:text-[60px] text-ink leading-[1.05] tracking-tight">
              Same Atom. Greater Carat.
              <span className="block italic text-plum-noir">
                Zero Earth Mining.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-muted leading-[1.8] mt-5 max-w-2xl">
              Chemically, optically, and physically identical to mined diamonds
              — selected for ideal cut proportions, set in recycled solid 14K
              &amp; 18K gold, and transparently graded before you choose.
            </p>

            {/* Quick Section Jump Navigation */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 mt-7">
              <a
                href="#the-science"
                className="px-4 py-2.5 bg-pure-white border border-border-pearl hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.4px] text-ink transition-colors text-center"
              >
                01 Optical Science
              </a>
              <a
                href="#carat-value"
                className="px-4 py-2.5 bg-pure-white border border-border-pearl hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.4px] text-ink transition-colors text-center"
              >
                02 Carat Value Slider
              </a>
              <a
                href="#spec-clarity"
                className="px-4 py-2.5 bg-pure-white border border-border-pearl hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.4px] text-ink transition-colors text-center"
              >
                03 Spec Clarity
              </a>
              <a
                href="#quality-checks"
                className="px-4 py-2.5 bg-pure-white border border-border-pearl hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.4px] text-ink transition-colors text-center"
              >
                04 10x Inspection
              </a>
            </div>
          </div>

          {/* Right Widescreen Macro Photography */}
          <div className="lg:col-span-6">
            <div className="border border-plum-noir/25 bg-velvet-noir overflow-hidden shadow-[0_20px_50px_rgba(17,13,16,0.12)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <MediaImage
                  src={EDITORIAL_MEDIA.whyDiamondMacro}
                  alt="Round brilliant, cushion, and radiant-cut lab-grown diamonds reflecting prismatic light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  transformWidth={1100}
                  className="object-cover"
                />
              </div>
              <div className="bg-plum-noir px-5 py-3.5 border-t border-pure-white/20 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-inter tracking-[1.5px] uppercase text-pearl/85">
                <span>Refractive Index 2.417 &bull; Dispersion 0.044</span>
                <span className="text-pure-white">
                  Type IIa Pure Carbon &bull; 10/10 Mohs
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Plum Noir Equivalence + Live Budget-to-Carat Slider */}
      <section
        id="the-science"
        className="w-full bg-plum-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-pure-white/15"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left: Scientific Equivalence Table */}
          <div className="lg:col-span-6">
            <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl/80 block mb-3">
              Gemological Fact
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-pure-white leading-[1.1] mb-4">
              Why Gemologists Cannot Tell Them Apart With the Naked Eye
            </h2>
            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] text-pearl/85 leading-[1.8] mb-8">
              A lab-grown diamond is not cubic zirconia or moissanite. Both
              earth-mined and studio-grown stones share the exact same
              carbon-atom crystal lattice, thermal conductivity, and light
              refraction.
            </p>

            <div className="border border-pure-white/25 bg-velvet-noir overflow-hidden">
              <div className="grid grid-cols-12 bg-plum-noir/70 px-5 py-3.5 text-[10.5px] font-inter font-semibold uppercase tracking-[1.6px] border-b border-pure-white/15">
                <div className="col-span-4 text-pearl">Property</div>
                <div className="col-span-4 text-pure-white">Lab-Grown</div>
                <div className="col-span-4 text-pearl/65">Mined</div>
              </div>
              <div className="divide-y divide-pure-white/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.metric}
                    className="grid grid-cols-12 gap-2 px-5 py-4 text-[12.5px] sm:text-[13px] font-inter items-center"
                  >
                    <div className="col-span-4 text-pure-white font-medium">
                      {row.metric}
                    </div>
                    <div className="col-span-4 text-pure-white font-normal">
                      {row.lab}
                    </div>
                    <div className="col-span-4 text-pearl/70 font-light">
                      {row.mined}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Budget Slider + Visual Millimeter Scale */}
          <div
            id="carat-value"
            className="lg:col-span-6 bg-pure-white text-ink border border-pure-white/30 p-6 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-inter font-medium text-[11px] tracking-[2.2px] uppercase text-plum-noir">
                Interactive Carat &amp; Spread Scale
              </span>
              <span className="font-cormorant text-[28px] font-semibold text-plum-noir leading-none">
                {formatFromUsd(budgetUsd, { maximumFractionDigits: 0 })}
              </span>
            </div>

            <h3 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-ink leading-tight">
              What Your Budget Buys
            </h3>
            <p className="font-inter font-light text-[13px] text-muted mt-1.5 mb-5">
              Slide or pick a budget tier ({currency}) to compare typical mined
              retail size against {BRAND_CONFIG.name} direct lab-grown carat
              presence:
            </p>

            {/* Range Slider */}
            <div className="mb-4">
              <label htmlFor="budget-carat-slider" className="sr-only">
                Fine jewelry budget
              </label>
              <input
                id="budget-carat-slider"
                type="range"
                min={1200}
                max={5000}
                step={100}
                value={budgetUsd}
                onChange={(e) => setBudgetUsd(Number(e.target.value))}
                className="w-full accent-plum-noir bg-pearl h-2 cursor-pointer"
              />
              <div className="flex justify-between font-inter text-[10.5px] text-muted mt-1">
                <span>{formatFromUsd(1200, { maximumFractionDigits: 0 })}</span>
                <span>{formatFromUsd(3000, { maximumFractionDigits: 0 })}</span>
                <span>{formatFromUsd(5000, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            {/* Preset Buttons */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {BUDGET_PRESETS_USD.map((preset) => {
                const active = budgetUsd === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setBudgetUsd(preset)}
                    className={`py-2.5 px-2 border font-inter text-[12px] font-medium transition-colors ${
                      active
                        ? "bg-plum-noir text-pure-white border-plum-noir"
                        : "bg-pearl text-ink border-border-pearl hover:border-plum-noir"
                    }`}
                  >
                    {formatFromUsd(preset, { maximumFractionDigits: 0 })}
                  </button>
                );
              })}
            </div>

            {/* Side-by-Side Millimeter Diamond Scale Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 border border-border-pearl bg-pearl flex flex-col justify-between">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-muted block mb-2">
                    Traditional Mined Retail
                  </span>
                  <div className="h-16 flex items-center justify-start">
                    <div
                      className="flex items-center justify-center rounded-full border border-dashed border-muted/60 bg-pure-white"
                      style={{
                        width: `${minedVisualPx}px`,
                        height: `${minedVisualPx}px`,
                      }}
                    >
                      <StoneShapeIcon
                        shapeId="round"
                        className="w-4/5 h-4/5 text-muted"
                        strokeWidth={1.1}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border-pearl">
                  <p className="font-cormorant text-[25px] text-ink leading-none">
                    ~{projection.minedCt} ct{" "}
                    <span className="text-[15px] text-muted">
                      ({projection.minedMm} mm)
                    </span>
                  </p>
                  <p className="font-inter text-[11.5px] text-muted mt-1">
                    {projection.minedQuality}
                  </p>
                </div>
              </div>

              <div className="p-5 border-2 border-plum-noir bg-pearl flex flex-col justify-between">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir font-semibold block mb-2">
                    {BRAND_CONFIG.name} Direct
                  </span>
                  <div className="h-16 flex items-center justify-start">
                    <div
                      className="flex items-center justify-center rounded-full bg-plum-noir shadow-md transition-all duration-200"
                      style={{
                        width: `${labVisualPx}px`,
                        height: `${labVisualPx}px`,
                      }}
                    >
                      <StoneShapeIcon
                        shapeId="round"
                        className="w-4/5 h-4/5 text-pure-white"
                        strokeWidth={1.2}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-plum-noir/25">
                  <p className="font-cormorant text-[27px] font-semibold text-plum-noir leading-none">
                    ~{projection.labCt} ct{" "}
                    <span className="text-[16px] font-normal text-ink">
                      ({projection.labMm} mm)
                    </span>
                  </p>
                  <p className="font-inter text-[11.5px] font-medium text-ink mt-1">
                    {projection.labQuality}
                  </p>
                </div>
              </div>
            </div>

            <p className="font-inter font-light text-[13px] text-ink leading-relaxed mt-4 bg-pearl border-l-2 border-plum-noir px-4 py-3">
              {projection.takeaway}
            </p>

            <div className="mt-6 pt-5 border-t border-border-pearl flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 font-inter font-medium text-[11px] uppercase tracking-[1.8px] text-plum-noir hover:text-velvet-noir transition-colors"
              >
                Compare Live Pieces in Shop
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-5 py-3 transition-colors"
              >
                Request Custom Stone Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Pure White Spec Clarity Explorer */}
      <section
        id="spec-clarity"
        className="w-full bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border-pearl mb-10">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2.5">
                <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
                Zero Jargon. Total Clarity.
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-[1.1]">
                Know Every Spec Before You Checkout.
              </h2>
            </div>

            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] font-medium text-plum-noir hover:text-velvet-noir border-b border-plum-noir/40 pb-1 self-start md:self-auto"
            >
              Read Full 4Cs &amp; Metals Guide{" "}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            {/* Left Interactive Tabs & Active Detail Card */}
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SPEC_TABS.map((tab) => {
                  const isActive = tab.id === activeSpecId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveSpecId(tab.id)}
                      className={`text-left p-4 border transition-colors ${
                        isActive
                          ? "bg-plum-noir border-plum-noir text-pure-white"
                          : "bg-pearl border-border-pearl text-ink hover:border-plum-noir"
                      }`}
                    >
                      <span
                        className={`block font-cormorant italic text-[18px] leading-none mb-1.5 ${
                          isActive ? "text-pearl" : "text-plum-noir"
                        }`}
                      >
                        {tab.code}
                      </span>
                      <span className="block font-inter font-medium text-[11.5px] uppercase tracking-[1px] leading-snug">
                        {tab.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Spec Detail Panel */}
              <div className="bg-pearl border border-border-pearl p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="font-inter text-[10.5px] uppercase tracking-[1.8px] text-plum-noir font-semibold">
                      {activeSpec.subtitle}
                    </p>
                    <h3 className="font-cormorant text-[30px] sm:text-[34px] text-ink font-normal mt-1">
                      {activeSpec.title}
                    </h3>
                  </div>
                  <div className="w-11 h-11 bg-plum-noir text-pure-white flex items-center justify-center shrink-0">
                    <ActiveSpecIcon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                </div>

                <p className="font-inter font-light text-[14px] sm:text-[15px] text-ink/85 leading-[1.78] mb-6">
                  {activeSpec.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeSpec.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="bg-pure-white border border-border-pearl px-4 py-3.5"
                    >
                      <span className="block font-inter text-[10px] uppercase tracking-[1.5px] text-muted">
                        {fact.label}
                      </span>
                      <span className="block font-inter font-medium text-[13px] text-ink mt-1">
                        {fact.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Square Craftsmanship Macro Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square max-h-[540px] w-full overflow-hidden border border-border-pearl bg-pearl">
                <MediaImage
                  src={EDITORIAL_MEDIA.whyCraftInspection}
                  alt="14K yellow gold oval solitaire ring with micro-pavé gallery beside jeweler tweezers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  transformWidth={900}
                  className="object-cover"
                />
              </div>
              <p className="font-inter font-light text-[12px] text-muted mt-3">
                Hand-finished 14K solid gold cathedral gallery &amp; micro-pavé
                halo inspection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Cool Pearl Lookbook + 10x Quality Checkpoints */}
      <section
        id="quality-checks"
        className="w-full bg-pearl border-t border-border-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left Portrait Lookbook Photo + Quick Shop Category Links */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[4/5] max-h-[580px] overflow-hidden border border-border-pearl bg-pure-white">
              <MediaImage
                src={EDITORIAL_MEDIA.whyEverydayLuxury}
                alt="14K gold diamond stud earrings, floating bezel pendant necklace, and solitaire ring stack on linen"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                transformWidth={900}
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-4">
              <Link
                href="/shop?category=earrings"
                className="text-center py-3 px-2 bg-pure-white border border-border-pearl hover:bg-plum-noir hover:border-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.3px] text-ink transition-colors"
              >
                Studs
              </Link>
              <Link
                href="/shop?category=necklaces"
                className="text-center py-3 px-2 bg-pure-white border border-border-pearl hover:bg-plum-noir hover:border-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.3px] text-ink transition-colors"
              >
                Pendants
              </Link>
              <Link
                href="/shop?category=rings"
                className="text-center py-3 px-2 bg-pure-white border border-border-pearl hover:bg-plum-noir hover:border-plum-noir hover:text-pure-white font-inter text-[11px] uppercase tracking-[1.3px] text-ink transition-colors"
              >
                Rings
              </Link>
            </div>
          </div>

          {/* Right Quality Checkpoints & Closing Actions */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-3">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Confidence From the Inside Out
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-[1.1] mb-4">
              Every Piece Cleared at 10x Magnification.
            </h2>
            <p className="font-inter font-light text-[15px] text-muted leading-[1.8] mb-8">
              True quality shows up after years of daily wear — the security of
              every prong tip, the fluidity of every clasp, and an exact
              laser-inscribed grading match.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUALITY_CHECKS.map((chk) => (
                <div
                  key={chk.num}
                  className="bg-pure-white border border-border-pearl hover:border-plum-noir p-6 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-cormorant italic text-[24px] text-plum-noir leading-none">
                      {chk.num}
                    </span>
                    <Check className="w-4 h-4 text-plum-noir" />
                  </div>
                  <h3 className="font-cormorant text-[23px] text-ink font-normal mb-2">
                    {chk.title}
                  </h3>
                  <p className="font-inter font-light text-[13px] text-muted leading-[1.72]">
                    {chk.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean Closing CTA Bar */}
            <div className="mt-9 pt-7 border-t border-border-pearl flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                <span>Explore Fine Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/certificate"
                className="inline-flex items-center justify-center border border-plum-noir bg-pure-white text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                View Sample IGI Reports
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-1.5 font-inter font-medium text-[11.5px] uppercase tracking-[1.5px] text-ink hover:text-plum-noir px-2 py-2 transition-colors"
              >
                Start a Custom Design
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
