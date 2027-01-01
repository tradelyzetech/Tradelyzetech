"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Ruler, ShieldCheck } from "lucide-react";
import type { ProductView } from "@/lib/catalog";
import { CATALOG_MEDIA, EDITORIAL_MEDIA } from "@/lib/constants";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";
import { ProductCard } from "@/components/shop/ProductCard";

const CATEGORY_TABS = [
  {
    index: "01",
    slug: "rings",
    matchCategories: ["rings"],
    name: "Engagement & Rings",
    shortLabel: "Rings",
    eyebrow: "US/CA Sizes 3–10 • Solid 14K / 18K & Platinum",
    tagline:
      "Signature cathedral ovals, luminous hidden halos, and continuous micro-pavé eternity bands crafted to order.",
    highlights: [
      "IGI & GIA Certified",
      "Half Sizes Available",
      "Complimentary Sizing Kit",
    ],
    editorialImage: EDITORIAL_MEDIA.certFolioRing,
    editorialAlt:
      "Cathedral oval lab-grown diamond engagement ring in luxury presentation",
    companionCard: {
      eyebrow: "Sizing & Fit",
      title: "Find Your Exact US / CA Ring Size",
      body: "Verify millimeter inside diameters or explore custom ring design with our concierge.",
      ctaLabel: "Open Size Guide",
      ctaHref: "/size-guide",
      secondaryLabel: "Design Custom Ring",
      secondaryHref: "/custom-order",
      image: EDITORIAL_MEDIA.craftSettingMacro,
    },
  },
  {
    index: "02",
    slug: "earrings",
    matchCategories: ["earrings"],
    name: "Diamond Earrings",
    shortLabel: "Earrings",
    eyebrow: "DEF Color • VS+ Matched Diamond Pairs",
    tagline:
      "Classic three-prong solitaire studs and fluid drop silhouettes engineered for featherlight all-day wear.",
    highlights: [
      "Matched Center Pairs",
      "Screw & Locking Backs",
      "Recycled 14K Gold",
    ],
    editorialImage: EDITORIAL_MEDIA.whyEverydayLuxury,
    editorialAlt:
      "Everyday luxury lab-grown diamond earrings worn in natural light",
    companionCard: {
      eyebrow: "Matched Clarity",
      title: "Precision-Graded Matched Pairs",
      body: "Every diamond earring pair is matched for symmetry, cut proportion, and optical brilliance.",
      ctaLabel: "Verify Certification",
      ctaHref: "/certificate",
      secondaryLabel: "Explore 4Cs Guide",
      secondaryHref: "/learn",
      image: EDITORIAL_MEDIA.whyDiamondMacro,
    },
  },
  {
    index: "03",
    slug: "necklaces",
    matchCategories: ["necklaces"],
    name: "Necklaces & Chains",
    shortLabel: "Necklaces",
    eyebrow: 'Adjustable 16"–18" Lengths • 14K Gold',
    tagline:
      "Sculpted bezel-set floating solitaires on fine cable chains crafted for clean collarbone layering.",
    highlights: ["Custom Chain Drops", "Low-Profile Bezel", "Seamless Clasp"],
    editorialImage: EDITORIAL_MEDIA.aboutWear,
    editorialAlt:
      "Fine layered lab-grown diamond necklace styled on collarbone",
    companionCard: {
      eyebrow: "Layering Proportions",
      title: "Interactive Chain Drop Guide",
      body: 'Compare 16", 18", and 20" collarbone placements before choosing your daily solitaire necklace.',
      ctaLabel: "Compare Chain Lengths",
      ctaHref: "/size-guide",
      secondaryLabel: "Shop Necklaces",
      secondaryHref: "/shop?category=necklaces",
      image: CATALOG_MEDIA.p07Pendant,
    },
  },
  {
    index: "04",
    slug: "bracelets",
    matchCategories: ["bracelets", "bangles"],
    name: "Bracelets & Bangles",
    shortLabel: "Bracelets",
    eyebrow: "Double Safety Clasp • Fluid Wrist Drape",
    tagline:
      "Articulated four-prong diamond tennis bracelets and hinged oval pavé bangles built to move smoothly without flipping.",
    highlights: [
      "Continuous Brilliance",
      "Double Box Safety Lock",
      "14K & 18K Solid Gold",
    ],
    editorialImage: CATALOG_MEDIA.p08Bracelet,
    editorialAlt:
      "Four-prong lab-grown diamond tennis bracelet in solid 14K gold",
    companionCard: {
      eyebrow: "Artisan Finish",
      title: "Engineered Against Flipping",
      body: "Micro-articulated basket links keep each lab-grown diamond upright along the curve of your wrist.",
      ctaLabel: "Explore Our Craft",
      ctaHref: "/our-craft",
      secondaryLabel: "Jewelry Care Guide",
      secondaryHref: "/care",
      image: EDITORIAL_MEDIA.craftFinishedArtistry,
    },
  },
  {
    index: "05",
    slug: "pendants",
    matchCategories: ["pendants"],
    name: "Solitaire Pendants",
    shortLabel: "Pendants",
    eyebrow: "Step-Cut & Trio Silhouettes • IGI Graded",
    tagline:
      "Architectural emerald-cut and three-stone diamond pendants framed in minimalist solid gold baskets.",
    highlights: [
      "Optical Hall-of-Mirrors",
      "Mirror-Polished Bails",
      "Ready to Gift",
    ],
    editorialImage: CATALOG_MEDIA.p07Pendant,
    editorialAlt: "Emerald-cut lab-grown diamond pendant necklace",
    companionCard: {
      eyebrow: "Bespoke Requests",
      title: "Customize Carat or Chain Drop",
      body: "Looking for a specific step-cut carat size or custom 18K gold bail? Work directly with our atelier.",
      ctaLabel: "Request Custom Order",
      ctaHref: "/custom-order",
      secondaryLabel: "Explore 4Cs Guide",
      secondaryHref: "/learn",
      image: EDITORIAL_MEDIA.learnDiamondAnatomy,
    },
  },
  {
    index: "06",
    slug: "sets",
    matchCategories: ["sets"],
    name: "Bridal & Wedding Sets",
    shortLabel: "Bridal Sets",
    eyebrow: "Engineered for Flush Band Alignment",
    tagline:
      "Curated engagement rings paired seamlessly with contoured micro-pavé bands for effortless daily stacking.",
    highlights: [
      "Flush Sit Alignment",
      "Complimentary Engraving",
      "Insured US & CA Delivery",
    ],
    editorialImage: CATALOG_MEDIA.p10Bridal1,
    editorialAlt:
      "Cathedral engagement ring paired flush with micro-pavé wedding band",
    companionCard: {
      eyebrow: "Bridal Concierge",
      title: "Pair Your Engagement & Wedding Bands",
      body: "Ensure your center gallery clears a micro-pavé band flush with zero gap, crafted simultaneously.",
      ctaLabel: "Start Bespoke Bridal",
      ctaHref: "/custom-order",
      secondaryLabel: "Contact Concierge",
      secondaryHref: "/contact",
      image: CATALOG_MEDIA.p10Bridal2,
    },
  },
] as const;

interface CategoryEditorialShowcaseProps {
  products: ProductView[];
}

export function CategoryEditorialShowcase({
  products,
}: CategoryEditorialShowcaseProps) {
  const { formatFromUsd } = useCurrency();
  const [activeSlug, setActiveSlug] = useState<string>("rings");

  const tabStats = useMemo(() => {
    const map: Record<
      string,
      { items: ProductView[]; count: number; minPrice: number | null }
    > = {};
    CATEGORY_TABS.forEach((tab) => {
      const matched = products.filter((p) =>
        (tab.matchCategories as readonly string[]).includes(
          String(p.category || "").toLowerCase().trim()
        )
      );
      const prices = matched
        .map((p) => p.livePriceUsd)
        .filter((val) => val > 0);
      map[tab.slug] = {
        items: matched,
        count: matched.length,
        minPrice: prices.length > 0 ? Math.min(...prices) : null,
      };
    });
    return map;
  }, [products]);

  const activeTab = useMemo(
    () => CATEGORY_TABS.find((t) => t.slug === activeSlug) || CATEGORY_TABS[0],
    [activeSlug]
  );

  const activeData = tabStats[activeTab.slug] || {
    items: [],
    count: 0,
    minPrice: null,
  };
  const displayedItems = activeData.items.slice(0, 3);
  const hasSingleItem = displayedItems.length === 1;

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="w-full bg-pearl py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-t border-border-pearl select-none"
    >
      <div className="w-full">
        {/* Asymmetric Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-border-pearl">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-3">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Interactive Category Stage
            </span>
            <h2
              id="shop-by-category-heading"
              className="font-cormorant font-normal text-[36px] sm:text-[44px] lg:text-[48px] text-ink tracking-tight leading-tight"
            >
              Shop by <span className="italic text-plum-noir">Category</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <p className="font-inter font-light text-[13.5px] text-muted max-w-md">
              Select a fine jewelry category to preview signature silhouettes
              and live solid-gold options directly below.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-ink hover:text-plum-noir border-b border-ink pb-1 whitespace-nowrap transition-colors"
            >
              View Full Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Cinema Category Tab Strip */}
        <div
          role="tablist"
          aria-label="Jewelry categories"
          className="flex items-center gap-2 overflow-x-auto lg:flex-wrap xl:flex-nowrap no-scrollbar py-6"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = tab.slug === activeTab.slug;
            const count = tabStats[tab.slug]?.count || 0;
            return (
              <button
                key={tab.slug}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveSlug(tab.slug)}
                className={`group shrink-0 inline-flex items-center gap-2 px-3 sm:px-3.5 py-2.5 border font-inter text-[10.5px] uppercase tracking-[1.1px] whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-plum-noir text-pure-white border-plum-noir shadow-[0_8px_20px_rgba(35,15,29,0.16)]"
                    : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir hover:text-plum-noir"
                }`}
              >
                <span
                  className={`font-cormorant text-[14px] font-semibold leading-none ${
                    isActive ? "text-pure-white/80" : "text-plum-noir"
                  }`}
                >
                  {tab.index}
                </span>
                <span className="font-medium">{tab.name}</span>
                {count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-sm ${
                      isActive
                        ? "bg-velvet-noir text-pure-white"
                        : "bg-pearl text-muted"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Cinema Split Stage: Left Campaign Panel (5 cols) + Right Live Shoppable Shelf (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Left Atmospheric Editorial Panel */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[380px] lg:min-h-[420px] bg-velvet-noir border border-pure-white/25 overflow-hidden flex flex-col justify-between p-5 sm:p-6 shadow-[0_20px_50px_rgba(22,8,18,0.14)]">
            {/* Cross-fading Background Visuals */}
            {CATEGORY_TABS.map((tab) => {
              const isCurrent = tab.slug === activeTab.slug;
              return (
                <div
                  key={tab.slug}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    isCurrent
                      ? "opacity-100 scale-100 z-0"
                      : "opacity-0 scale-105 z-0 pointer-events-none"
                  }`}
                >
                  <MediaImage
                    src={tab.editorialImage}
                    alt={tab.editorialAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    transformWidth={900}
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-velvet-noir via-velvet-noir/55 to-velvet-noir/30" />
                </div>
              );
            })}

            {/* Top Badges */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 bg-plum-noir/95 backdrop-blur-sm border border-pure-white/30 px-3.5 py-1.5 font-inter text-[10px] uppercase tracking-[1.8px] text-pure-white">
                {activeTab.index} &bull; {activeTab.shortLabel}
              </span>
              {activeData.minPrice && (
                <span className="bg-velvet-noir/85 backdrop-blur-sm border border-pure-white/20 px-3.5 py-1.5 font-inter text-[10.5px] tracking-[1.2px] uppercase text-pure-white">
                  From {formatFromUsd(activeData.minPrice)}
                </span>
              )}
            </div>

            {/* Bottom Editorial Narrative + Direct Shop CTA */}
            <div className="relative z-10 mt-auto pt-12">
              <p className="font-inter text-[10.5px] uppercase tracking-[1.8px] text-pearl/85 mb-2">
                {activeTab.eyebrow}
              </p>
              <h3 className="font-cormorant text-[34px] sm:text-[42px] leading-[1.08] font-normal text-pure-white">
                {activeTab.name}
              </h3>
              <p className="font-inter font-light text-[13.5px] sm:text-[14px] leading-[1.7] text-pearl/85 mt-3 max-w-lg">
                {activeTab.tagline}
              </p>

              {/* Spec Highlights */}
              <div className="flex flex-wrap gap-2 mt-4">
                {activeTab.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 font-inter text-[10px] uppercase tracking-[1.2px] px-2.5 py-1 bg-pure-white/10 backdrop-blur-sm border border-pure-white/20 text-pure-white"
                  >
                    <ShieldCheck className="w-3 h-3 text-pure-white" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-6 pt-5 border-t border-pure-white/15">
                <Link
                  href={`/shop?category=${activeTab.slug}`}
                  className="inline-flex items-center gap-2 bg-pure-white hover:bg-pearl text-plum-noir px-6 py-3.5 font-inter font-medium text-[11px] uppercase tracking-[1.8px] transition-colors"
                >
                  Shop {activeTab.shortLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/custom-order"
                  className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.6px] text-pure-white hover:text-pearl border-b border-pure-white/35 pb-1 transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-pure-white" />
                  Customize Design
                </Link>
              </div>
            </div>
          </div>

          {/* Right Live Shoppable Product Strip */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-pure-white border border-border-pearl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-border-pearl">
              <div>
                <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-plum-noir block">
                  Live In {activeTab.name}
                </span>
                <p className="font-cormorant text-[24px] text-ink leading-tight mt-0.5">
                  Select a Metal Finish or Inspect Details
                </p>
              </div>

              <Link
                href={`/shop?category=${activeTab.slug}`}
                className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.5px] font-medium text-plum-noir hover:text-velvet-noir transition-colors"
              >
                See All ({activeData.count || displayedItems.length})
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {hasSingleItem ? (
              /* Balanced 2-Column Stage when category has 1 active piece */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 flex-grow items-stretch">
                <div className="h-full">
                  <ProductCard product={displayedItems[0]} compact />
                </div>

                <div className="bg-pearl border border-border-pearl flex flex-col justify-between overflow-hidden">
                  <div className="relative aspect-[16/9] max-h-[200px] w-full overflow-hidden bg-pearl">
                    <MediaImage
                      src={activeTab.companionCard.image}
                      alt={activeTab.companionCard.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      transformWidth={640}
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-plum-noir mb-2">
                        <Ruler className="w-3.5 h-3.5" />
                        <span className="font-inter text-[10px] uppercase tracking-[1.8px] font-medium">
                          {activeTab.companionCard.eyebrow}
                        </span>
                      </div>
                      <h4 className="font-cormorant text-[26px] text-ink leading-snug">
                        {activeTab.companionCard.title}
                      </h4>
                      <p className="font-inter font-light text-[13px] leading-[1.65] text-muted mt-2">
                        {activeTab.companionCard.body}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-4 border-t border-border-pearl">
                      <Link
                        href={activeTab.companionCard.ctaHref}
                        className="inline-flex items-center gap-1.5 bg-plum-noir hover:bg-velvet-noir text-pure-white px-4 py-2.5 font-inter text-[10.5px] uppercase tracking-[1.5px] transition-colors"
                      >
                        {activeTab.companionCard.ctaLabel}
                        <ArrowRight className="w-3.5 h-3.5 text-pure-white" />
                      </Link>
                      <Link
                        href={activeTab.companionCard.secondaryHref}
                        className="font-inter text-[10.5px] uppercase tracking-[1.4px] text-ink hover:text-plum-noir underline underline-offset-4"
                      >
                        {activeTab.companionCard.secondaryLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : displayedItems.length > 0 ? (
              <div
                className={`grid gap-5 flex-grow ${
                  displayedItems.length === 2
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                }`}
              >
                {displayedItems.map((product) => (
                  <ProductCard key={product.id} product={product} compact />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-pearl border border-border-pearl flex-grow">
                <p className="font-cormorant text-[26px] text-ink">
                  Curating New {activeTab.name} Silhouettes
                </p>
                <p className="font-inter font-light text-[13px] text-muted mt-1 max-w-md">
                  Explore our full catalog or request a bespoke piece built to
                  your preferred diamond cut and carat weight.
                </p>
                <Link
                  href="/custom-order"
                  className="mt-5 inline-flex items-center gap-2 bg-plum-noir text-pure-white px-6 py-3 font-inter text-[11px] uppercase tracking-[1.5px]"
                >
                  Request Custom Design{" "}
                  <ArrowRight className="w-3.5 h-3.5 text-pure-white" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
