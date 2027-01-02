"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  BookOpen,
  ShieldCheck,
  Layers,
  Ruler,
  Compass,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { EDITORIAL_MEDIA } from "@/lib/constants";
import { MediaImage } from "@/components/media/MediaImage";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";

const CHAPTERS = [
  { num: "01", label: "The 4Cs Interactive", href: "#the-4cs" },
  { num: "02", label: "Diamond Shapes", href: "#shapes" },
  { num: "03", label: "14K, 18K & Platinum", href: "#metals" },
  { num: "04", label: "CVD vs HPHT Science", href: "#cvd-hpht" },
  { num: "05", label: "Buyer FAQ", href: "#learn-faq" },
];

type FourCKey = "cut" | "color" | "clarity" | "carat";

interface FourCOption {
  id: string;
  label: string;
  badge: string;
  summary: string;
  specs: { k: string; v: string }[];
}

interface FourCCategory {
  code: string;
  name: string;
  tagline: string;
  intro: string;
  tip: string;
  options: FourCOption[];
}

const FOUR_CS_DATA: Record<FourCKey, FourCCategory> = {
  cut: {
    code: "01",
    name: "Cut",
    tagline: "The #1 Driver of Visible Sparkle",
    intro:
      "Cut does not mean shape — it measures how accurately a diamond's facets angle light back to your eye. Even a D-color stone looks muted if cut too shallow or too deep.",
    tip: `${BRAND_CONFIG.name} prioritizes Ideal and Excellent cut symmetry across every center stone.`,
    options: [
      {
        id: "ideal",
        label: "Ideal / Excellent",
        badge: "Studio Standard",
        summary:
          "Maximum internal light return, balanced arrows pattern, crisp edge-to-edge white light and spectral fire.",
        specs: [
          { k: "Light Return", v: "Optimal Brilliance & Fire" },
          { k: "Table / Depth", v: "Precision Proportions" },
        ],
      },
      {
        id: "very-good",
        label: "Very Good",
        badge: "Balanced Option",
        summary:
          "Reflects nearly all incoming light with virtually no leakage to the naked eye — occasionally chosen on fancy cuts.",
        specs: [
          { k: "Light Return", v: "Strong Scintillation" },
          { k: "Symmetry", v: "Tight Facet Alignment" },
        ],
      },
      {
        id: "poor-avoid",
        label: "Fair / Shallow",
        badge: "We Exclude",
        summary:
          "Allows light to escape through the bottom pavilion instead of returning through the crown, creating dull center zones.",
        specs: [
          { k: "Light Return", v: "Noticeable Windowing" },
          { k: "Status", v: "Excluded from Inventory" },
        ],
      },
    ],
  },
  color: {
    code: "02",
    name: "Color",
    tagline: "Match Your Stone to Your Precious Metal",
    intro:
      "Diamonds are graded D through Z based on trace nitrogen absence. The right color grade depends heavily on whether you wear White Gold / Platinum or Yellow Gold.",
    tip: "Choose D–F for crisp icy sparkle in White Gold & Platinum, or E–H to complement 14K Yellow Gold.",
    options: [
      {
        id: "def",
        label: "D – E (Colorless)",
        badge: "Icy White Benchmark",
        summary:
          "Virtually zero detectable tint under studio light — ideal for Platinum, 14K White Gold, and emerald/asscher step cuts.",
        specs: [
          { k: "Best Metals", v: "14K White Gold & 950 Platinum" },
          { k: "Visual Tone", v: "Crisp Architectural White" },
        ],
      },
      {
        id: "f-grade",
        label: "F (Colorless)",
        badge: "Most Popular Pick",
        summary:
          "Indistinguishable from D face-up to almost every observer while letting you prioritize a larger carat or VVS clarity.",
        specs: [
          { k: "Best Metals", v: "All Metals (White, Yellow, Rose)" },
          { k: "Visual Tone", v: "Bright Pure Brilliance" },
        ],
      },
      {
        id: "gh",
        label: "G – H (Near Colorless)",
        badge: "Classic Value",
        summary:
          "Faces up clean white while pairing naturally with 14K Yellow or Rose Gold prongs and bezels.",
        specs: [
          { k: "Best Metals", v: "14K Yellow Gold & 14K Rose Gold" },
          { k: "Visual Tone", v: "Soft Subtle Warmth" },
        ],
      },
    ],
  },
  clarity: {
    code: "03",
    name: "Clarity",
    tagline: "What Looks Clean to the Human Eye",
    intro:
      "Gemologists grade internal microscopic inclusions at 10x loupe magnification. Beyond VS1, differences are invisible without specialized optics.",
    tip: "VS1–VVS2 delivers 100% eye-clean sparkle without overpaying for microscopic perfection only a microscope sees.",
    options: [
      {
        id: "vvs",
        label: "IF – VVS2",
        badge: "Collector Purist",
        summary:
          "Near-microscopic purity even under 10x magnification. Recommended primarily for large step cuts like Emerald and Asscher.",
        specs: [
          { k: "10x Inspection", v: "Minimal Pinpoint Traces" },
          { k: "Best Shapes", v: "Emerald, Asscher, 3ct+ Solitaires" },
        ],
      },
      {
        id: "vs",
        label: "VS1 – VS2",
        badge: "Smart Luxury Sweet Spot",
        summary:
          "Completely eye-clean face-up in real life. Lets you allocate budget toward superior cut proportions and a fuller carat size.",
        specs: [
          { k: "Naked Eye", v: "100% Eye-Clean Face-Up" },
          { k: "Best Shapes", v: "Round, Oval, Radiant, Cushion, Pear" },
        ],
      },
      {
        id: "si",
        label: "SI1",
        badge: "Vetted Selectively",
        summary:
          "Selected only when inclusions sit discreetly under a prong or table perimeter and remain unseen at arm's length.",
        specs: [
          { k: "Selection Rule", v: "Hand-Inspected for Zero Clouding" },
          { k: "Usage", v: "Select Everyday & Accent Stones" },
        ],
      },
    ],
  },
  carat: {
    code: "04",
    name: "Carat",
    tagline: "Actual Millimeter Spread on the Hand",
    intro:
      "Carat measures physical weight (1 carat = 0.20 grams), while elongated cuts like Oval, Emerald, and Marquise show larger millimeter coverage per carat than deep cuts.",
    tip: "Compare millimeter length and width below to picture true proportion on US & CA ring sizes.",
    options: [
      {
        id: "1ct",
        label: "1.00 – 1.25 ct",
        badge: "Refined Everyday",
        summary:
          "Low-profile classic proportion that stacks cleanly inside any everyday ring wardrobe without overpowering slender fingers.",
        specs: [
          { k: "Round Spread", v: "~6.4 – 6.9 mm Diameter" },
          { k: "Oval Spread", v: "~7.8 × 5.6 mm Elongated" },
        ],
      },
      {
        id: "2ct",
        label: "1.80 – 2.25 ct",
        badge: "Signature Engagement",
        summary:
          "Noticeable statement brilliance across the finger with crisp gallery proportions — our most requested engagement range.",
        specs: [
          { k: "Round Spread", v: "~7.9 – 8.4 mm Diameter" },
          { k: "Oval Spread", v: "~9.8 × 6.9 mm Elongated" },
        ],
      },
      {
        id: "3ct",
        label: "2.75 – 3.25 ct+",
        badge: "High-Jewelry Statement",
        summary:
          "Commanding finger coverage best paired with sturdy 4- or 6-prong cathedral baskets and solid 14K/18K gold shanks.",
        specs: [
          { k: "Round Spread", v: "~9.0 – 9.5 mm Diameter" },
          { k: "Oval Spread", v: "~11.2 × 7.8 mm Elongated" },
        ],
      },
    ],
  },
};

const DIAMOND_SHAPE_GUIDE = [
  { name: "Round", slug: "round", ratio: "1.00", note: "58 precision facets engineered for peak symmetrical light return." },
  { name: "Oval", slug: "oval", ratio: "1.35 – 1.48", note: "Elongates the finger softly with generous face-up spread." },
  { name: "Emerald", slug: "emerald", ratio: "1.35 – 1.50", note: "Long architectural step facets with clean mirror flashes." },
  { name: "Radiant", slug: "radiant", ratio: "1.20 – 1.35", note: "Trimmed corners pairing rectangular lines with crushed-ice fire." },
  { name: "Cushion", slug: "cushion", ratio: "1.00 – 1.15", note: "Soft rounded corners delivering pillowy vintage brilliance." },
  { name: "Pear", slug: "pear", ratio: "1.45 – 1.60", note: "Graceful teardrop silhouette flattering solitaire rings and drops." },
  { name: "Marquise", slug: "marquise", ratio: "1.85 – 2.10", note: "Regal pointed silhouette offering maximum surface length per carat." },
  { name: "Princess", slug: "princess", ratio: "1.00 – 1.04", note: "Crisp modern square geometry with sharp chevron scintillation." },
];

const METALS_COMPARISON = [
  {
    metal: "14K Solid Gold (Yellow, White, Rose)",
    purity: "58.3% Pure Gold",
    feel: "Most durable everyday choice for prongs, clasps, and stackable bands; resists subtle dings better than softer high-karat alloys.",
  },
  {
    metal: "18K Solid Gold (Yellow, White, Rose)",
    purity: "75.0% Pure Gold",
    feel: "Richer saturated gold tone and noticeably heavier heirloom density, ideal for dress pieces and custom engagement solitaires.",
  },
  {
    metal: "950 Platinum",
    purity: "95.0% Pure Platinum",
    feel: "Naturally luminous white without rhodium replating — hypoallergenic, heavy, and exceptionally secure around center diamond prongs.",
  },
];

const GROWTH_METHODS = [
  {
    id: "cvd",
    code: "Growth Method 01",
    title: "CVD (Chemical Vapor Deposition)",
    pills: ["Type IIa Pure Carbon", "Low Pressure Plasma", "Clean Crystal Clarity"],
    summary:
      "A wafer-thin diamond seed sits inside an ultra-clean vacuum chamber filled with carbon-rich methane plasma. Ionized carbon atoms bond layer-by-layer onto the seed over several weeks — producing high-purity Type IIa diamonds prized for optical clarity.",
    bestFor:
      "Preferred for colorless D–F oval, emerald, and radiant cuts requiring crisp step-cut transparency.",
  },
  {
    id: "hpht",
    code: "Growth Method 02",
    title: "HPHT (High Pressure High Temperature)",
    pills: ["55,000+ Atmospheres", "1,400°C Press Cell", "Isotropic Octahedral Rough"],
    summary:
      "Replicating deep earth mantle physics — over 55,000 atmospheres of pressure and 1,400°C — pure carbon melts inside a press cell and crystallizes evenly around a diamond seed into crisp rough ready for master cutting.",
    bestFor:
      "Prized for balanced octahedral crystal geometry and naturally crisp colorless light transmission.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Are lab-grown diamonds genuinely real diamonds?",
    a: "Yes. Both the FTC and leading gemological laboratories classify lab-grown diamonds as real diamonds. They share identical carbon crystal structure, refractive index (2.417), and 10/10 Mohs hardness with mined diamonds.",
  },
  {
    q: "Can a jeweler tell a lab-grown diamond apart visually?",
    a: "No — not with the naked eye or a standard 10x jeweler loupe. Only specialized UV luminescence spectroscopy detects whether a stone grew inside the earth or inside a CVD/HPHT reactor.",
  },
  {
    q: "What should I prioritize first when choosing specs?",
    a: "Start with Cut and Shape first, since cut controls brightness and shape defines personality on the hand. From there, E–F Color and VS1–VS2 Clarity look spotless face-up while maximizing carat presence.",
  },
  {
    q: `Do ${BRAND_CONFIG.name} stones include independent certification?`,
    a: "Center diamonds and eligible solitaire pieces arrive with independent IGI or GIA grading dossiers verifying exact carat weight, measurements, color, clarity, and girdle laser serial numbers.",
  },
  {
    q: "Should I pick 14K Gold or 18K Gold for daily wear?",
    a: "For everyday engagement rings, tennis bracelets, and stackers worn continuously, 14K solid gold offers stronger scratch and bend resistance while maintaining identical water resistance and lifetime shine.",
  },
];

export default function DiamondEducationHub() {
  const [activeC, setActiveC] = useState<FourCKey>("cut");
  const [selectedOptionMap, setSelectedOptionMap] = useState<
    Record<FourCKey, string>
  >({
    cut: "ideal",
    color: "f-grade",
    clarity: "vs",
    carat: "2ct",
  });
  const [activeGrowthId, setActiveGrowthId] = useState("cvd");

  const currentCategory = FOUR_CS_DATA[activeC] || FOUR_CS_DATA.cut;
  const activeOptionId = selectedOptionMap[activeC];
  const currentOption =
    currentCategory.options.find((o) => o.id === activeOptionId) ||
    currentCategory.options[0];

  const handleSelectOption = (optionId: string) => {
    setSelectedOptionMap((prev) => ({ ...prev, [activeC]: optionId }));
  };

  const specProfileSummary = useMemo(() => {
    return (Object.entries(FOUR_CS_DATA) as [FourCKey, FourCCategory][]).map(
      ([key, cat]) => {
        const chosen =
          cat.options.find((o) => o.id === selectedOptionMap[key]) ||
          cat.options[0];
        return {
          key,
          name: cat.name,
          label: chosen.label,
        };
      }
    );
  }, [selectedOptionMap]);

  return (
    <>
      {/* 1. Full-Width Cool Pearl Masthead */}
      <section className="w-full bg-pearl py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-b border-border-pearl">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 bg-plum-noir border border-pure-white/25 px-3.5 py-1.5 mb-5">
              <BookOpen className="w-3.5 h-3.5 text-pure-white" />
              <span className="font-inter font-medium text-[10.5px] tracking-[2.2px] uppercase text-pure-white">
                Diamond Education Library
              </span>
            </div>

            <h1 className="font-cormorant font-normal text-[40px] sm:text-[54px] lg:text-[62px] text-ink leading-[1.06]">
              The Diamond &amp; Metal
              <span className="block italic text-plum-noir">
                Buyer&apos;s Guide.
              </span>
            </h1>

            <p className="font-inter font-light text-[15px] sm:text-[16px] text-muted leading-[1.8] mt-5 max-w-2xl">
              Everything collectors across the USA &amp; Canada need to evaluate
              Cut, Color, Clarity, Carat millimeter spread, silhouette ratios,
              and 14K vs 18K precious metals — explained clearly without sales
              jargon.
            </p>

            {/* Quick Chapter Directory */}
            <div className="mt-7 pt-6 border-t border-border-pearl grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CHAPTERS.map((chap) => (
                <a
                  key={chap.num}
                  href={chap.href}
                  className="group flex items-center gap-2.5 px-3.5 py-3 bg-pure-white hover:bg-plum-noir border border-border-pearl hover:border-plum-noir transition-colors"
                >
                  <span className="font-cormorant italic text-[17px] text-plum-noir group-hover:text-pearl shrink-0">
                    {chap.num}
                  </span>
                  <span className="font-inter font-medium text-[11px] leading-tight tracking-[0.6px] uppercase text-ink group-hover:text-pure-white">
                    {chap.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-square max-h-[540px] w-full overflow-hidden border border-plum-noir/25 bg-velvet-noir">
              <MediaImage
                src={EDITORIAL_MEDIA.learnDiamondAnatomy}
                alt="Ideal-cut round brilliant and oval lab-grown diamonds side-by-side showing facet symmetry"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                transformWidth={900}
                className="object-cover"
              />
            </div>
            <p className="font-inter font-light text-[12px] text-muted mt-3">
              Ideal round brilliant light symmetry alongside an elongated oval
              facet structure
            </p>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Pure White Interactive 4Cs Explorer + Live Spec Profile */}
      <section
        id="the-4cs"
        className="w-full bg-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-border-pearl"
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border-pearl mb-8">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2.5">
                <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
                Module 01 &bull; Interactive Guide
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-tight">
                Master the 4Cs Before You Choose
              </h2>
            </div>
            <p className="font-inter font-light text-[13.5px] text-muted max-w-md">
              Select Cut, Color, Clarity, or Carat below and build your custom
              spec combination to match live inventory.
            </p>
          </div>

          {/* 4Cs Selector Strip */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7"
            role="tablist"
            aria-label="Diamond 4Cs selector"
          >
            {(Object.entries(FOUR_CS_DATA) as [FourCKey, FourCCategory][]).map(
              ([key, item]) => {
                const isSelected = activeC === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveC(key)}
                    className={`text-left px-5 py-4 border transition-colors ${
                      isSelected
                        ? "bg-plum-noir border-plum-noir text-pure-white"
                        : "bg-pearl border-border-pearl text-ink hover:border-plum-noir"
                    }`}
                  >
                    <span
                      className={`block font-inter text-[10px] uppercase tracking-[1.8px] ${
                        isSelected ? "text-pearl/80" : "text-muted"
                      }`}
                    >
                      C-{item.code}
                    </span>
                    <span className="block font-cormorant text-[26px] font-normal mt-0.5">
                      {item.name}
                    </span>
                  </button>
                );
              }
            )}
          </div>

          {/* Active C Interactive Panel */}
          <div className="bg-pearl border border-border-pearl p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="font-inter text-[10.5px] uppercase tracking-[1.8px] text-plum-noir font-semibold">
                  {currentCategory.tagline}
                </p>
                <h3 className="font-cormorant text-[32px] sm:text-[36px] text-ink font-normal mt-1">
                  Understanding {currentCategory.name}
                </h3>
              </div>
              <p className="font-inter font-light text-[14.5px] sm:text-[15px] text-ink/85 leading-[1.8]">
                {currentCategory.intro}
              </p>

              <div className="bg-pure-white border-l-2 border-plum-noir px-5 py-4">
                <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir font-semibold mb-1">
                  Atelier Recommendation
                </span>
                <p className="font-inter text-[13px] text-muted leading-relaxed">
                  {currentCategory.tip}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {/* Grade Option Pills */}
              <div className="flex flex-wrap gap-2.5">
                {currentCategory.options.map((opt) => {
                  const isOptSelected = opt.id === currentOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt.id)}
                      className={`px-4 py-2.5 border font-inter text-[12px] font-medium tracking-[0.5px] transition-colors ${
                        isOptSelected
                          ? "bg-plum-noir border-plum-noir text-pure-white"
                          : "bg-pure-white border-border-pearl text-ink hover:border-plum-noir"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Grade Card */}
              <div className="bg-pure-white border border-border-pearl p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h4 className="font-cormorant text-[28px] text-ink">
                    {currentOption.label}
                  </h4>
                  <span className="inline-flex px-3 py-1 bg-plum-noir font-inter text-[10px] uppercase tracking-[1.4px] text-pure-white font-medium">
                    {currentOption.badge}
                  </span>
                </div>

                <p className="font-inter font-light text-[14px] text-muted leading-[1.75] mb-6">
                  {currentOption.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentOption.specs.map((spec) => (
                    <div
                      key={spec.k}
                      className="bg-pearl border border-border-pearl px-4 py-3"
                    >
                      <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-muted">
                        {spec.k}
                      </span>
                      <span className="block font-inter font-medium text-[13px] text-ink mt-0.5">
                        {spec.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Live Personalized 4Cs Summary Bar */}
          <div className="mt-6 bg-velvet-noir text-pure-white border border-pure-white/25 p-5 sm:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            <div>
              <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-pearl/80 block mb-2">
                Your Personalized 4Cs Profile
              </span>
              <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                {specProfileSummary.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveC(item.key)}
                    className="text-left group"
                  >
                    <span className="font-inter text-[10px] uppercase tracking-wider text-pearl/65 block">
                      {item.name}
                    </span>
                    <span className="font-cormorant text-[20px] text-pure-white group-hover:text-pearl transition-colors">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-pure-white hover:bg-pearl text-plum-noir px-6 py-3.5 font-inter text-[11px] font-medium uppercase tracking-[1.6px] transition-colors"
              >
                <span>Browse Matching Jewelry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center gap-2 border border-pure-white/30 hover:border-pure-white text-pure-white px-5 py-3.5 font-inter text-[11px] font-medium uppercase tracking-[1.6px] transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-pure-white" />
                <span>Request Custom Stone</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Cool Pearl Shoppable Diamond Shape & Ratio Guide */}
      <section
        id="shapes"
        className="w-full bg-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border-pearl mb-10">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2.5">
                <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
                Module 02 &bull; Silhouettes &amp; Ratios
              </span>
              <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-tight">
                Compare Iconic Diamond Shapes
              </h2>
            </div>
            <p className="font-inter font-light text-[13.5px] text-muted max-w-md">
              Select any silhouette to browse live {BRAND_CONFIG.name} pieces
              crafted in that cut.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DIAMOND_SHAPE_GUIDE.map((shape) => (
              <Link
                key={shape.slug}
                href={`/shop?shape=${shape.slug}`}
                className="group bg-pure-white border border-border-pearl hover:border-plum-noir p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(35,15,29,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-pearl group-hover:bg-plum-noir border border-border-pearl group-hover:border-plum-noir flex items-center justify-center transition-colors">
                      <StoneShapeIcon
                        shapeId={shape.slug}
                        className="w-7 h-7 text-ink group-hover:text-pure-white transition-colors"
                        strokeWidth={1.15}
                      />
                    </div>
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-muted">
                      Ratio {shape.ratio}
                    </span>
                  </div>

                  <h3 className="font-cormorant text-[26px] text-ink group-hover:text-plum-noir font-normal mb-2 transition-colors">
                    {shape.name}
                  </h3>
                  <p className="font-inter font-light text-[13px] text-muted leading-relaxed">
                    {shape.note}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-border-pearl flex items-center justify-between font-inter font-medium text-[11px] uppercase tracking-[1.4px] text-plum-noir">
                  <span>Shop {shape.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Width Plum Noir Metals + Velvet Noir CVD vs. HPHT */}
      <section
        id="metals"
        className="w-full bg-plum-noir text-pure-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-pure-white/15"
      >
        <div className="w-full space-y-16">
          {/* Top: Metals Guide + Multi-Alloy Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-pure-white/25">
                <MediaImage
                  src={EDITORIAL_MEDIA.learnMetalAlloys}
                  alt="Four minimalist diamond rings comparing 14K white gold, yellow gold, rose gold, and platinum polish"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  transformWidth={1000}
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl/80 block">
                Module 03 &bull; Precious Metal Guide
              </span>
              <h2 className="font-cormorant font-normal text-[34px] sm:text-[42px] text-pure-white leading-[1.1]">
                Choosing 14K Gold, 18K Gold, or Platinum
              </h2>

              <div className="space-y-3.5">
                {METALS_COMPARISON.map((m) => (
                  <div
                    key={m.metal}
                    className="bg-velvet-noir border border-pure-white/20 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-cormorant text-[23px] text-pure-white font-normal">
                        {m.metal}
                      </h3>
                      <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-pearl/80">
                        {m.purity}
                      </span>
                    </div>
                    <p className="font-inter font-light text-[13px] text-pearl/80 leading-relaxed">
                      {m.feel}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom: Interactive CVD vs HPHT Crystal Cultivation Comparison */}
          <div
            id="cvd-hpht"
            className="bg-velvet-noir border border-pure-white/20 p-6 sm:p-10"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-pure-white/15 mb-7">
              <div>
                <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-pearl/80 block mb-2">
                  Module 04 &bull; Crystal Cultivation
                </span>
                <h2 className="font-cormorant font-normal text-[34px] sm:text-[40px] text-pure-white leading-tight">
                  How Lab Diamonds Crystallize: CVD vs HPHT
                </h2>
              </div>
              <Link
                href="/why-lab-grown"
                className="inline-flex items-center gap-2 font-inter text-[11px] uppercase tracking-[1.8px] text-pearl hover:text-pure-white transition-colors shrink-0"
              >
                Compare Lab-Grown vs Mined Value
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {GROWTH_METHODS.map((method) => {
                const selected = method.id === activeGrowthId;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setActiveGrowthId(method.id)}
                    className={`text-left cursor-pointer p-6 sm:p-8 border transition-colors ${
                      selected
                        ? "bg-plum-noir border-pure-white"
                        : "bg-pure-white/[0.03] border-pure-white/15 hover:border-pure-white/45"
                    }`}
                  >
                    <span className="font-inter text-[10px] uppercase tracking-[2px] text-pearl/80 block mb-2">
                      {method.code}
                    </span>
                    <h3 className="font-cormorant text-[28px] text-pure-white font-normal mb-3">
                      {method.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {method.pills.map((pill) => (
                        <span
                          key={pill}
                          className="font-inter text-[10px] uppercase tracking-[1.2px] px-2.5 py-1 bg-velvet-noir/75 border border-pure-white/15 text-pearl"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <p className="font-inter font-light text-[13.5px] sm:text-[14px] text-pearl/85 leading-[1.78]">
                      {method.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-pure-white/15 flex items-start gap-2">
                      <Check className="w-4 h-4 text-pure-white shrink-0 mt-0.5" />
                      <span className="font-inter text-[12px] text-pure-white/90">
                        {method.bestFor}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Full-Width Cool Pearl Practical Buyer FAQ */}
      <section
        id="learn-faq"
        className="w-full bg-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-border-pearl"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-3">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Module 05 &bull; Practical Answers
            </span>
            <h2 className="font-cormorant font-normal text-[36px] sm:text-[44px] text-ink leading-[1.1] mb-4">
              Common Buyer Questions
            </h2>
            <p className="font-inter font-light text-[14.5px] text-muted leading-[1.8] mb-7">
              Still deciding between two diamond cuts or US / CA ring sizes?
              Explore our interactive sizing charts and sample IGI certificates
              or start a custom piece.
            </p>

            <div className="bg-pure-white border border-border-pearl p-6 space-y-3.5">
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-ink">
                <Ruler className="w-4 h-4 text-plum-noir" />
                <Link
                  href="/size-guide"
                  className="hover:text-plum-noir underline underline-offset-4"
                >
                  US &amp; CA Ring &amp; Bracelet Size Guide
                </Link>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-ink">
                <ShieldCheck className="w-4 h-4 text-plum-noir" />
                <Link
                  href="/certificate"
                  className="hover:text-plum-noir underline underline-offset-4"
                >
                  Inspect Sample IGI Certificates
                </Link>
              </div>
              <div className="flex items-center gap-2.5 font-inter text-[13px] text-ink">
                <Layers className="w-4 h-4 text-plum-noir" />
                <Link
                  href="/our-craft"
                  className="hover:text-plum-noir underline underline-offset-4"
                >
                  See Our 4-Stage Bench Process
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center border border-plum-noir bg-pure-white text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11.5px] uppercase tracking-[1.8px] px-7 py-4 transition-colors"
              >
                Start a Custom Design
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-pure-white border border-border-pearl divide-y divide-border-pearl px-6 sm:px-8">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="group py-6 cursor-pointer">
                <summary className="flex justify-between items-center gap-4 list-none [&::-webkit-details-marker]:hidden font-cormorant text-[23px] text-ink font-normal focus:outline-none">
                  <span>{item.q}</span>
                  <span className="text-plum-noir font-light text-[24px] block group-open:hidden leading-none shrink-0">
                    +
                  </span>
                  <span className="text-plum-noir font-light text-[24px] hidden group-open:block leading-none shrink-0">
                    &minus;
                  </span>
                </summary>
                <p className="mt-3 font-inter text-[14px] text-muted leading-[1.8] font-light pr-6">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
