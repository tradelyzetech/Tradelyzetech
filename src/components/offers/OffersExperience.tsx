"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  ArrowRight,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  RotateCcw,
  Tag,
  Mail,
  LayoutGrid,
  Grid3x3,
  X,
} from "lucide-react";
import type { ProductView, PromoCodeView } from "@/lib/catalog";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { ProductCard } from "@/components/shop/ProductCard";

const CATEGORY_LABELS: Record<string, string> = {
  rings: "Rings",
  earrings: "Earrings",
  necklaces: "Necklaces",
  pendants: "Pendants",
  bracelets: "Bracelets",
  bangles: "Bangles",
  sets: "Bridal Sets",
};

/* Swatch hexes represent actual physical precious alloy finishes only */
const METAL_FINISH_OPTIONS = [
  { label: "All", swatch: null },
  { label: "White Gold", swatch: "#E5E7EB" },
  { label: "Yellow Gold", swatch: "#E6CA97" },
  { label: "Rose Gold", swatch: "#E8B4A8" },
  { label: "Platinum", swatch: "#D1D5DB" },
];

const BUDGET_OPTIONS_USD = [0, 1200, 2000, 2800];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "discount_pct", label: "Highest % Off" },
  { value: "savings_usd", label: "Biggest Savings" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

function formatCategoryLabel(category: string): string {
  const key = String(category || "").toLowerCase().trim();
  if (CATEGORY_LABELS[key]) return CATEGORY_LABELS[key];
  if (!key) return "Fine Jewelry";
  return key.charAt(0).toUpperCase() + key.slice(1);
}

function formatExpiryDate(dateStr: string | null): string | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function matchesMetalFinish(product: ProductView, targetMetal: string): boolean {
  if (!targetMetal || targetMetal === "All") return true;
  const target = targetMetal.toLowerCase();
  const variantColors = Array.isArray(product.colourVariants)
    ? product.colourVariants.map((v) => String(v.name || "").toLowerCase())
    : [];
  const optionColors = Array.isArray(product.colourOptions)
    ? product.colourOptions.map((c) => String(c.name || "").toLowerCase())
    : [];
  const allKarats = [
    String(product.karat || "").toLowerCase(),
    ...(Array.isArray(product.availableKarats)
      ? product.availableKarats.map((k) => String(k || "").toLowerCase())
      : []),
  ];
  const baseMetal = String(product.metalType || "").toLowerCase();

  if (target === "platinum") {
    return (
      baseMetal.includes("platinum") ||
      allKarats.some((k) => k.includes("platinum")) ||
      variantColors.some((c) => c.includes("platinum"))
    );
  }
  return (
    variantColors.some((c) => c.includes(target)) ||
    optionColors.some((c) => c.includes(target)) ||
    baseMetal === target
  );
}

interface OffersExperienceProps {
  saleProducts: ProductView[];
  promos: PromoCodeView[];
}

export default function OffersExperience({
  saleProducts,
  promos,
}: OffersExperienceProps) {
  const { formatFromUsd } = useCurrency();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMetal, setSelectedMetal] = useState("All");
  const [maxBudgetUsd, setMaxBudgetUsd] = useState(0);
  const [sortBy, setSortBy] = useState("featured");
  const [gridDensity, setGridDensity] = useState<"3col" | "4col">("4col");
  const [copiedCode, setCopiedCode] = useState("");

  const [email, setEmail] = useState("");
  const [isSubmittingEmail, setIsSubmittingEmail] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  const enrichedProducts = useMemo(() => {
    return saleProducts.map((product) => {
      const priceVal = Number(product.livePriceUsd) || 0;
      const compareVal = Number(product.comparePriceUsd) || 0;
      const savingsUsd = Math.max(0, compareVal - priceVal);
      const discountPct =
        compareVal > 0 ? Math.round((savingsUsd / compareVal) * 100) : 0;
      return {
        product,
        categoryKey: String(product.category || "").toLowerCase().trim(),
        priceVal,
        savingsUsd,
        discountPct,
      };
    });
  }, [saleProducts]);

  const summaryStats = useMemo(() => {
    const peakPromoDiscount =
      promos.length > 0
        ? Math.max(...promos.map((p) => Number(p.discountPercentage) || 0))
        : 0;
    if (enrichedProducts.length === 0) {
      return {
        count: 0,
        peakDiscountPct: peakPromoDiscount,
        maxSavingsUsd: 0,
      };
    }
    const peakProductDiscount = Math.max(
      ...enrichedProducts.map((item) => item.discountPct)
    );
    return {
      count: enrichedProducts.length,
      peakDiscountPct: Math.max(peakProductDiscount, peakPromoDiscount),
      maxSavingsUsd: Math.max(...enrichedProducts.map((item) => item.savingsUsd)),
    };
  }, [enrichedProducts, promos]);

  const categoryTabs = useMemo(() => {
    const counts = new Map<string, number>();
    enrichedProducts.forEach((item) => {
      if (!item.categoryKey) return;
      counts.set(item.categoryKey, (counts.get(item.categoryKey) || 0) + 1);
    });
    const tabs = [
      { key: "all", label: "All Offers", count: enrichedProducts.length },
    ];
    counts.forEach((count, key) => {
      tabs.push({ key, label: formatCategoryLabel(key), count });
    });
    return tabs;
  }, [enrichedProducts]);

  const visibleProducts = useMemo(() => {
    let filtered = enrichedProducts;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.categoryKey === selectedCategory);
    }
    if (selectedMetal !== "All") {
      filtered = filtered.filter((item) =>
        matchesMetalFinish(item.product, selectedMetal)
      );
    }
    if (maxBudgetUsd > 0) {
      filtered = filtered.filter((item) => item.priceVal <= maxBudgetUsd);
    }

    const sorted = [...filtered];
    if (sortBy === "discount_pct") {
      sorted.sort((a, b) => b.discountPct - a.discountPct);
    } else if (sortBy === "savings_usd") {
      sorted.sort((a, b) => b.savingsUsd - a.savingsUsd);
    } else if (sortBy === "price_asc") {
      sorted.sort((a, b) => a.priceVal - b.priceVal);
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => b.priceVal - a.priceVal);
    }
    return sorted;
  }, [enrichedProducts, selectedCategory, selectedMetal, maxBudgetUsd, sortBy]);

  const activeFilterChips = useMemo(() => {
    const chips: { key: string; label: string; clear: () => void }[] = [];
    if (selectedCategory !== "all") {
      chips.push({
        key: "cat",
        label: formatCategoryLabel(selectedCategory),
        clear: () => setSelectedCategory("all"),
      });
    }
    if (selectedMetal !== "All") {
      chips.push({
        key: "metal",
        label: selectedMetal,
        clear: () => setSelectedMetal("All"),
      });
    }
    if (maxBudgetUsd > 0) {
      chips.push({
        key: "budget",
        label: `Under ${formatFromUsd(maxBudgetUsd, { maximumFractionDigits: 0 })}`,
        clear: () => setMaxBudgetUsd(0),
      });
    }
    return chips;
  }, [selectedCategory, selectedMetal, maxBudgetUsd, formatFromUsd]);

  const resetOfferFilters = () => {
    setSelectedCategory("all");
    setSelectedMetal("All");
    setMaxBudgetUsd(0);
    setSortBy("featured");
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? "" : prev));
      }, 2200);
    } catch {
      setCopiedCode(code);
    }
  };

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setSubscribeError("Please enter your email address.");
      return;
    }

    setSubscribeError("");
    setIsSubmittingEmail(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubscribeError(
          data?.error || "Unable to register your email right now."
        );
        return;
      }

      setIsSubscribed(true);
      setEmail("");
    } catch {
      setSubscribeError("Connection issue. Please try again in a moment.");
    } finally {
      setIsSubmittingEmail(false);
    }
  };

  return (
    <>
      {/* Full-Width Plum Noir Private Archive Masthead */}
      <section className="w-full bg-plum-noir text-pure-white border-b border-pure-white/20 px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[0.22em] uppercase text-pearl/85 mb-3.5">
              <span className="w-5 h-[1px] bg-pure-white" aria-hidden="true" />
              Private Archive &amp; Seasonal Privileges
            </span>
            <h1 className="font-cormorant text-[40px] sm:text-[52px] lg:text-[60px] leading-[1.05] text-pure-white font-normal">
              Curated <span className="italic text-pearl">Markdowns</span> &amp;
              Privileges
            </h1>
            <p className="font-inter font-light text-[14.5px] sm:text-[15.5px] leading-[1.7] text-pearl/85 max-w-2xl mt-4">
              Preferred seasonal pricing on select IGI and GIA-certified
              lab-grown diamond silhouettes crafted in solid 14K and 18K
              recycled gold. Limited quantities while pieces remain in stock.
            </p>
          </div>

          {/* Dark Framed Live Metrics Card */}
          <div className="lg:col-span-5">
            <div className="bg-velvet-noir border border-pure-white/25 p-5 sm:p-6">
              <div className="grid grid-cols-3 divide-x divide-pure-white/15">
                <div className="pr-3 sm:pr-4">
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-pearl/80 mb-1.5">
                    Available Now
                  </p>
                  <p className="font-cormorant text-[30px] sm:text-[34px] text-pure-white leading-none">
                    {summaryStats.count}
                  </p>
                  <p className="font-inter text-[11px] text-pearl/65 mt-1">
                    {summaryStats.count === 1
                      ? "Curated piece"
                      : "Curated pieces"}
                  </p>
                </div>

                <div className="px-3 sm:px-4">
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-pearl/80 mb-1.5">
                    Savings Up To
                  </p>
                  <p className="font-cormorant text-[30px] sm:text-[34px] text-pure-white leading-none">
                    {summaryStats.peakDiscountPct}%
                  </p>
                  <p className="font-inter text-[11px] text-pearl/65 mt-1">
                    {summaryStats.maxSavingsUsd > 0
                      ? `Up to ${formatFromUsd(summaryStats.maxSavingsUsd, {
                          maximumFractionDigits: 0,
                        })} off`
                      : "Select privileges"}
                  </p>
                </div>

                <div className="pl-3 sm:pl-4">
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-pearl/80 mb-1.5">
                    US &amp; CA Ship
                  </p>
                  <p className="font-cormorant text-[30px] sm:text-[34px] text-pure-white leading-none">
                    Free
                  </p>
                  <p className="font-inter text-[11px] text-pearl/65 mt-1">
                    Insured Express
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Checkout Privileges Strip on Cool Pearl */}
      {promos.length > 0 && (
        <section className="w-full bg-pearl border-b border-border-pearl px-4 sm:px-6 lg:px-8 py-6">
          <div className="w-full">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3.5">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-plum-noir" />
                <span className="font-inter text-[11px] uppercase tracking-[0.18em] text-plum-noir font-semibold">
                  Active Checkout Privileges
                </span>
              </div>
              <span className="font-inter text-[11.5px] text-muted">
                Click code to copy and apply in your checkout bag
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {promos.map((promo) => {
                const isCopied = copiedCode === promo.code;
                const collectionLabel =
                  promo.collectionName || "Select Fine Jewelry";
                const expiry = formatExpiryDate(promo.endDate);
                const targetHref = promo.collectionSlug
                  ? `/shop?collection=${encodeURIComponent(promo.collectionSlug)}`
                  : "/shop";

                return (
                  <div
                    key={promo.id || promo.code}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-pure-white border border-border-pearl px-5 py-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center bg-plum-noir text-pure-white font-inter text-[11px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1">
                          {promo.discountPercentage}% OFF
                        </span>
                        <p className="font-cormorant text-[23px] text-ink leading-tight">
                          {collectionLabel}
                        </p>
                      </div>
                      <p className="font-inter text-[12px] text-muted mt-1">
                        Apply at checkout
                        {expiry ? ` • Valid through ${expiry}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleCopyCode(promo.code)}
                        className="inline-flex items-center gap-2 border border-dashed border-plum-noir/50 bg-pearl hover:bg-plum-noir hover:text-pure-white px-3.5 py-2 font-inter text-[12px] font-medium tracking-[0.12em] uppercase text-ink transition-colors"
                        aria-label={`Copy promo code ${promo.code}`}
                      >
                        <span>{isCopied ? "Copied" : promo.code}</span>
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <Link
                        href={targetHref}
                        className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[0.14em] font-medium text-plum-noir hover:text-velvet-noir transition-colors whitespace-nowrap"
                      >
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Full-Width Interactive Sale Grid Section */}
      <section className="w-full bg-pure-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="w-full">
          {enrichedProducts.length > 0 ? (
            <>
              {/* Row 1: Category Filter Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4">
                {categoryTabs.map((tab) => {
                  const active = selectedCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSelectedCategory(tab.key)}
                      className={`shrink-0 px-4 py-2.5 font-inter text-[11.5px] tracking-[0.1em] uppercase transition-colors border ${
                        active
                          ? "bg-plum-noir text-pure-white border-plum-noir"
                          : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`ml-1.5 text-[10.5px] ${
                          active ? "text-pearl/80" : "text-muted"
                        }`}
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Row 2: Interactive Metal Swatches, Budget Pills, Density Toggle & Sort */}
              <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-3.5 sm:px-4 bg-pearl border border-border-pearl mb-5">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Inline Metal Swatches */}
                  <div className="flex items-center gap-1.5">
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-muted mr-1">
                      Metal:
                    </span>
                    {METAL_FINISH_OPTIONS.map((metal) => {
                      const active = selectedMetal === metal.label;
                      if (!metal.swatch) {
                        return (
                          <button
                            key={metal.label}
                            type="button"
                            onClick={() => setSelectedMetal("All")}
                            className={`px-2.5 py-1 font-inter text-[10px] uppercase tracking-wider border transition-colors ${
                              active
                                ? "bg-plum-noir text-pure-white border-plum-noir"
                                : "bg-pure-white text-muted border-border-pearl hover:border-plum-noir"
                            }`}
                          >
                            All
                          </button>
                        );
                      }
                      return (
                        <button
                          key={metal.label}
                          type="button"
                          onClick={() =>
                            setSelectedMetal((prev) =>
                              prev === metal.label ? "All" : metal.label
                            )
                          }
                          title={metal.label}
                          aria-label={`Filter offers by ${metal.label}`}
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                            active
                              ? "ring-2 ring-offset-2 ring-plum-noir"
                              : "ring-1 ring-black/15 hover:ring-plum-noir"
                          }`}
                          style={{ backgroundColor: metal.swatch }}
                        />
                      );
                    })}
                  </div>

                  {/* Offer Budget Quick-Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 md:pl-3 md:border-l border-border-pearl">
                    <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-muted mr-1">
                      Budget:
                    </span>
                    {BUDGET_OPTIONS_USD.map((val) => {
                      const active = maxBudgetUsd === val;
                      const label =
                        val === 0
                          ? "All Budgets"
                          : `Under ${formatFromUsd(val, {
                              maximumFractionDigits: 0,
                            })}`;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setMaxBudgetUsd(val)}
                          className={`px-2.5 py-1.5 font-inter text-[10.5px] uppercase tracking-wider border transition-colors ${
                            active
                              ? "bg-plum-noir text-pure-white border-plum-noir"
                              : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Controls: Live Count, 3/4 Col Switch & Sort */}
                <div className="flex items-center gap-3 ml-auto">
                  <span className="hidden sm:inline font-inter text-[12px] text-muted">
                    Showing {visibleProducts.length} of {enrichedProducts.length}
                  </span>

                  <div
                    className="hidden xl:inline-flex items-center border border-border-pearl bg-pure-white p-0.5"
                    role="group"
                    aria-label="Grid density"
                  >
                    <button
                      type="button"
                      onClick={() => setGridDensity("3col")}
                      title="3-Column Editorial View"
                      aria-label="3 columns"
                      className={`p-1.5 transition-colors ${
                        gridDensity === "3col"
                          ? "bg-plum-noir text-pure-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <Grid3x3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGridDensity("4col")}
                      title="4-Column Gallery View"
                      aria-label="4 columns"
                      className={`p-1.5 transition-colors ${
                        gridDensity === "4col"
                          ? "bg-plum-noir text-pure-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 border border-border-pearl bg-pure-white px-3 py-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-plum-noir" />
                    <label htmlFor="offers-sort" className="sr-only">
                      Sort offers
                    </label>
                    <select
                      id="offers-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-transparent font-inter text-[11px] uppercase tracking-[1px] font-medium text-ink focus:outline-none cursor-pointer"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          Sort: {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              {activeFilterChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {activeFilterChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={chip.clear}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-pearl border border-plum-noir/30 text-ink font-inter text-[11px] hover:bg-plum-noir hover:text-pure-white transition-colors"
                    >
                      <span>{chip.label}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={resetOfferFilters}
                    className="inline-flex items-center gap-1 px-2.5 py-1 font-inter text-[10.5px] uppercase tracking-wider text-plum-noir hover:text-velvet-noir transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset All</span>
                  </button>
                </div>
              )}

              {visibleProducts.length > 0 ? (
                <div
                  className={`grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-5 xl:gap-6 ${
                    gridDensity === "3col" ? "xl:grid-cols-3" : "xl:grid-cols-4"
                  }`}
                >
                  {visibleProducts.map(({ product }) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-14 border border-border-pearl bg-pearl px-4">
                  <p className="font-cormorant text-[28px] text-ink">
                    No markdown pieces matched these filter criteria.
                  </p>
                  <button
                    type="button"
                    onClick={resetOfferFilters}
                    className="mt-4 px-7 py-3 bg-plum-noir text-pure-white font-inter text-[11px] uppercase tracking-[0.16em] hover:bg-velvet-noir transition-colors"
                  >
                    View All Offers
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Empty State when no discounted products exist */
            <div className="max-w-xl mx-auto text-center py-14 px-6 border border-border-pearl bg-pearl">
              <p className="font-inter text-[11px] uppercase tracking-[0.2em] text-plum-noir mb-3 font-medium">
                Private Releases
              </p>
              <h2 className="font-cormorant text-[34px] text-ink font-normal mb-3">
                Seasonal archive offers are currently between releases.
              </h2>
              <p className="font-inter text-[14px] leading-[1.7] text-muted mb-7">
                Join our private list below to receive early access when limited
                markdown pieces open, or browse our permanent collection.
              </p>

              <NotifyForm
                email={email}
                setEmail={setEmail}
                isSubmitting={isSubmittingEmail}
                isSubscribed={isSubscribed}
                error={subscribeError}
                onSubmit={handleNotifySubmit}
                variant="light"
              />

              <div className="mt-7 pt-6 border-t border-border-pearl">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 font-inter text-[12px] uppercase tracking-[0.16em] font-medium text-plum-noir hover:text-velvet-noir transition-colors"
                >
                  Explore Full Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* US & CA Collector Assurances in Cool Pearl & Plum Noir */}
      <section className="w-full bg-pearl border-y border-border-pearl py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-plum-noir text-pure-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <h3 className="font-cormorant text-[23px] text-ink font-normal">
                IGI &amp; GIA Certified
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-muted mt-1">
                Every seasonal offer includes full independent diamond grading
                documentation and laser girdle verification.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-plum-noir text-pure-white flex items-center justify-center shrink-0 mt-0.5">
              <Truck className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <h3 className="font-cormorant text-[23px] text-ink font-normal">
                Free Insured Shipping
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-muted mt-1">
                Complimentary tracked express delivery with adult signature
                protection across the United States &amp; Canada.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-plum-noir text-pure-white flex items-center justify-center shrink-0 mt-0.5">
              <RotateCcw className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <h3 className="font-cormorant text-[23px] text-ink font-normal">
                30-Day Easy Returns
              </h3>
              <p className="font-inter text-[13px] leading-[1.6] text-muted mt-1">
                All archive and seasonal markdown purchases retain the same
                30-day return privilege as our core collection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Persistent Velvet Noir Private Release Alerts Band */}
      <section className="w-full bg-velvet-noir text-pure-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-plum-noir border border-pure-white/25 px-3 py-1 text-pure-white mb-3.5">
              <Mail className="w-3.5 h-3.5" />
              <span className="font-inter text-[10px] uppercase tracking-[0.2em]">
                Private Release Alerts
              </span>
            </div>
            <h2 className="font-cormorant text-[34px] sm:text-[42px] leading-tight font-normal text-pure-white">
              First access to upcoming seasonal markdowns.
            </h2>
            <p className="font-inter font-light text-[14px] leading-[1.7] text-pearl/75 mt-2 max-w-xl">
              Receive quiet, direct notifications whenever select engagement
              silhouettes or ready-to-ship fine jewelry pieces open at preferred
              pricing.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <NotifyForm
              email={email}
              setEmail={setEmail}
              isSubmitting={isSubmittingEmail}
              isSubscribed={isSubscribed}
              error={subscribeError}
              onSubmit={handleNotifySubmit}
              variant="dark"
            />
          </div>
        </div>
      </section>
    </>
  );
}

interface NotifyFormProps {
  email: string;
  setEmail: (val: string) => void;
  isSubmitting: boolean;
  isSubscribed: boolean;
  error: string;
  onSubmit: (e: React.FormEvent) => void;
  variant?: "dark" | "light";
}

function NotifyForm({
  email,
  setEmail,
  isSubmitting,
  isSubscribed,
  error,
  onSubmit,
  variant = "dark",
}: NotifyFormProps) {
  if (isSubscribed) {
    return (
      <div
        className={`p-4 border-l-[3px] border-pure-white font-inter text-[14px] ${
          variant === "dark"
            ? "bg-plum-noir text-pure-white"
            : "bg-pure-white text-ink border-plum-noir"
        }`}
      >
        You are on the private offers list. Watch your inbox for our next
        curated release.
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 w-full">
        <label htmlFor={`offers-notify-email-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`offers-notify-email-${variant}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          disabled={isSubmitting}
          className={`flex-grow px-4 py-3.5 font-inter text-[14px] focus:outline-none transition-colors ${
            variant === "dark"
              ? "bg-pure-white text-ink border border-transparent focus:border-pure-white"
              : "bg-pure-white text-ink border border-border-pearl focus:border-plum-noir"
          }`}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-7 py-3.5 font-inter font-medium text-[11px] tracking-[1.8px] uppercase transition-colors duration-300 whitespace-nowrap disabled:opacity-60 ${
            variant === "dark"
              ? "bg-pure-white text-plum-noir hover:bg-pearl"
              : "bg-plum-noir text-pure-white hover:bg-velvet-noir"
          }`}
        >
          {isSubmitting ? "Registering..." : "Notify Me"}
        </button>
      </form>
      {error && (
        <p
          className={`mt-2.5 font-inter text-[12px] ${
            variant === "dark" ? "text-red-300" : "text-red-700"
          }`}
        >
          {error}
        </p>
      )}
    </div>
  );
}
