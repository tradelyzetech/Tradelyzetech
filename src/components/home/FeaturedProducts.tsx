"use client";

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Tag } from "lucide-react";
import type { ProductView } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

const EDIT_LENSES = [
  { key: "all", label: "All Bestsellers" },
  { key: "offers", label: "Seasonal Offers" },
  { key: "bridal", label: "Engagement & Bridal" },
  { key: "everyday", label: "Everyday Fine" },
] as const;

type LensKey = (typeof EDIT_LENSES)[number]["key"];

interface FeaturedProductsProps {
  products: ProductView[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  const [activeLens, setActiveLens] = useState<LensKey>("all");
  const [startIndex, setStartIndex] = useState(0);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const lensBuckets = useMemo(() => {
    const offers: ProductView[] = [];
    const bridal: ProductView[] = [];
    const everyday: ProductView[] = [];

    products.forEach((product) => {
      const cat = String(product.category || "").toLowerCase().trim();
      const isDiscounted =
        product.comparePriceUsd !== null &&
        product.comparePriceUsd > product.livePriceUsd;

      if (isDiscounted) offers.push(product);
      if (["rings", "sets"].includes(cat)) bridal.push(product);
      if (
        ["earrings", "necklaces", "bracelets", "bangles", "pendants"].includes(
          cat
        )
      ) {
        everyday.push(product);
      }
    });

    return {
      all: products,
      offers,
      bridal,
      everyday,
    };
  }, [products]);

  const availableLenses = useMemo(() => {
    return EDIT_LENSES.filter(
      (lens) => (lensBuckets[lens.key]?.length || 0) > 0
    ).map((lens) => ({
      ...lens,
      count: lensBuckets[lens.key]?.length || 0,
    }));
  }, [lensBuckets]);

  const filteredProducts = useMemo(() => {
    return lensBuckets[activeLens] || products;
  }, [lensBuckets, activeLens, products]);

  const handleSelectLens = (lens: LensKey) => {
    setActiveLens(lens);
    setStartIndex(0);
    if (mobileTrackRef.current) {
      mobileTrackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const desktopVisibleCount = 4;
  const maxDesktopIndex = Math.max(
    0,
    filteredProducts.length - desktopVisibleCount
  );
  const clampedStart = Math.min(startIndex, maxDesktopIndex);

  const handleDesktopPrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleDesktopNext = () => {
    setStartIndex((prev) => (prev >= maxDesktopIndex ? 0 : prev + 1));
  };

  const handleMobileScroll = (direction: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const step = Math.round(el.clientWidth * 0.8);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const progressRatio =
    filteredProducts.length <= desktopVisibleCount
      ? 100
      : ((clampedStart + desktopVisibleCount) / filteredProducts.length) * 100;

  return (
    <section
      aria-labelledby="signature-edit-heading"
      className="w-full bg-pure-white py-14 md:py-20 px-4 sm:px-6 lg:px-8 select-none"
    >
      <div className="w-full">
        {/* Asymmetric Editorial Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-border-pearl mb-7">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2.5">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              The Signature Edit
            </span>
            <h2
              id="signature-edit-heading"
              className="font-cormorant font-normal text-[34px] sm:text-[42px] lg:text-[46px] text-ink tracking-tight leading-[1.08]"
            >
              Collector Favorites{" "}
              <span className="italic text-plum-noir">&amp; Everyday Icons</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:pb-1">
            <Link
              href="/offers"
              className="inline-flex items-center gap-2 border border-plum-noir/25 bg-pearl hover:bg-plum-noir text-plum-noir hover:text-pure-white px-4 py-2.5 font-inter text-[11px] uppercase tracking-[1.5px] font-medium transition-colors"
            >
              <Tag className="w-3.5 h-3.5" />
              Seasonal Offers
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-ink hover:text-plum-noir border-b border-ink pb-1 transition-colors"
            >
              Shop Full Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Lens Filter Bar + Desktop Carousel Controls */}
        {availableLenses.length > 0 && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
            <div
              role="tablist"
              aria-label="Filter signature pieces"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0"
            >
              {availableLenses.map((lens) => {
                const active = activeLens === lens.key;
                return (
                  <button
                    key={lens.key}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => handleSelectLens(lens.key)}
                    className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 font-inter text-[11px] uppercase tracking-[1.4px] transition-colors border ${
                      active
                        ? "bg-plum-noir text-pure-white border-plum-noir"
                        : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                    }`}
                  >
                    <span>{lens.label}</span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-pure-white/80" : "text-muted"
                      }`}
                    >
                      ({lens.count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Counter & Controls */}
            <div className="hidden lg:flex items-center gap-4 shrink-0">
              <span className="font-inter text-[11.5px] tracking-[0.8px] uppercase text-muted">
                Showing {Math.min(clampedStart + 1, filteredProducts.length)}–
                {Math.min(
                  clampedStart + desktopVisibleCount,
                  filteredProducts.length
                )}{" "}
                of {filteredProducts.length}
              </span>

              {filteredProducts.length > desktopVisibleCount && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDesktopPrev}
                    disabled={clampedStart === 0}
                    aria-label="Previous signature pieces"
                    className="w-9 h-9 border border-border-pearl bg-pure-white text-ink flex items-center justify-center transition-colors hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white disabled:opacity-35 disabled:pointer-events-none"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDesktopNext}
                    aria-label="Next signature pieces"
                    className="w-9 h-9 border border-border-pearl bg-pure-white text-ink flex items-center justify-center transition-colors hover:border-plum-noir hover:bg-plum-noir hover:text-pure-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Carousel / Empty State */}
        {filteredProducts.length > 0 ? (
          <>
            {/* DESKTOP (lg+): 4-Card Sliding Carousel Rail */}
            <div className="hidden lg:block">
              <div className="overflow-hidden w-full">
                <div
                  className="flex -mx-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translateX(-${clampedStart * 25}%)`,
                  }}
                >
                  {filteredProducts.map((product) => (
                    <div key={product.id} className="w-1/4 shrink-0 px-2.5">
                      <ProductCard product={product} compact />
                    </div>
                  ))}
                </div>
              </div>

              {/* Carousel Progress Track */}
              {filteredProducts.length > desktopVisibleCount && (
                <div className="mt-7 flex items-center gap-4">
                  <div className="flex-grow h-[2px] bg-border-pearl overflow-hidden">
                    <div
                      className="h-full bg-plum-noir transition-all duration-500"
                      style={{ width: `${progressRatio}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: maxDesktopIndex + 1 }).map(
                      (_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setStartIndex(idx)}
                          aria-label={`Jump to carousel position ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            clampedStart === idx
                              ? "w-6 bg-plum-noir"
                              : "w-1.5 bg-ink/20 hover:bg-ink/45"
                          }`}
                        />
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* MOBILE & TABLET (< lg): Smooth Native Snap Carousel + Step Arrows */}
            <div className="lg:hidden">
              <div
                ref={mobileTrackRef}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
              >
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="w-[80%] sm:w-[46%] md:w-[32%] shrink-0 snap-start"
                  >
                    <ProductCard product={product} compact />
                  </div>
                ))}
              </div>

              {filteredProducts.length > 1 && (
                <div className="flex items-center justify-between mt-4">
                  <span className="font-inter text-[11px] uppercase tracking-[1.2px] text-muted">
                    Swipe to explore {filteredProducts.length} icons
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleMobileScroll(-1)}
                      aria-label="Scroll left"
                      className="w-8 h-8 border border-border-pearl bg-pure-white text-ink flex items-center justify-center"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMobileScroll(1)}
                      aria-label="Scroll right"
                      className="w-8 h-8 border border-border-pearl bg-pure-white text-ink flex items-center justify-center"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-border-pearl bg-pearl px-4">
            <p className="font-inter font-light text-[14px] text-muted">
              No signature jewelry pieces match this selection right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
