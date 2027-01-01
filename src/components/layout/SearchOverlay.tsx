"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { X, Search, ArrowRight } from "lucide-react";
import {
  CATALOG_MEDIA,
  DIAMOND_SHAPE_CATALOG,
  SETTING_STYLE_CATALOG,
} from "@/lib/constants";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";
import { MediaImage } from "@/components/media/MediaImage";
import { useCurrency } from "@/components/providers/CurrencyProvider";

export interface SearchTrendingItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  priceUsd: number;
  imageUrl: string | null;
}

interface SearchResultRow {
  id: string;
  name: string;
  slug: string;
  category: string;
  sku: string | null;
  priceUsd: number;
  imageUrl: string | null;
}

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  trendingProducts: SearchTrendingItem[];
}

const US_SEARCH_CATEGORIES = [
  {
    name: "Engagement & Rings",
    keyword: "rings",
    slug: "rings",
    image: CATALOG_MEDIA.p01White,
  },
  {
    name: "Diamond Earrings",
    keyword: "earrings studs huggie",
    slug: "earrings",
    image: CATALOG_MEDIA.p04White,
  },
  {
    name: "Necklaces",
    keyword: "necklaces floating chain",
    slug: "necklaces",
    image: CATALOG_MEDIA.p06Yellow,
  },
  {
    name: "Pendants",
    keyword: "pendants emerald chain",
    slug: "pendants",
    image: CATALOG_MEDIA.p07Pendant,
  },
  {
    name: "Tennis Bracelets",
    keyword: "bracelets tennis",
    slug: "bracelets",
    image: CATALOG_MEDIA.p08Bracelet,
  },
  {
    name: "Diamond Bangles",
    keyword: "bangles cuff hinged",
    slug: "bangles",
    image: CATALOG_MEDIA.p09Bangle,
  },
  {
    name: "Bridal Sets",
    keyword: "bridal sets wedding",
    slug: "sets",
    image: CATALOG_MEDIA.p10Bridal1,
  },
] as const;

const US_SEARCH_SHAPES = DIAMOND_SHAPE_CATALOG.slice(0, 8);

const US_POPULAR_QUERIES = [
  "Oval Solitaire",
  "Hidden Halo",
  "Tennis Bracelet",
  "Diamond Studs",
  "Bridal Set",
  "14K Yellow Gold",
] as const;

const US_CORE_STYLES = SETTING_STYLE_CATALOG.filter((s) =>
  [
    "4-prong",
    "halo",
    "hidden-halo",
    "bezel",
    "cathedral",
    "knife-edge",
    "micro-pave",
  ].includes(s.slug)
);

export function SearchOverlay({
  isOpen,
  onClose,
  trendingProducts,
}: SearchOverlayProps) {
  const { formatFromUsd } = useCurrency();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [matchedProducts, setMatchedProducts] = useState<SearchResultRow[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setSearchTerm("");
    setDebouncedTerm("");
    setMatchedProducts([]);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 150);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const q = debouncedTerm.trim();
    if (!isOpen || q.length < 2) return;

    const controller = new AbortController();
    fetch(`/api/search?q=${encodeURIComponent(q)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : { results: [] }))
      .then((data) => {
        setMatchedProducts(Array.isArray(data?.results) ? data.results : []);
        setIsSearching(false);
      })
      .catch((err) => {
        if (err?.name !== "AbortError") {
          setMatchedProducts([]);
          setIsSearching(false);
        }
      });

    return () => controller.abort();
  }, [isOpen, debouncedTerm]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchTerm("");
        setDebouncedTerm("");
        setMatchedProducts([]);
        onClose();
      }
    };
    if (isOpen) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const trimmedQuery = debouncedTerm.trim().toLowerCase();
  const isWaitingDebounce =
    searchTerm.trim().toLowerCase() !== trimmedQuery || isSearching;

  const { matchedCategories, matchedShapes, matchedStyles } = useMemo(() => {
    if (!trimmedQuery) {
      return {
        matchedCategories: [],
        matchedShapes: [],
        matchedStyles: [],
      };
    }

    const tokens = trimmedQuery.split(/\s+/).filter(Boolean);

    const cats = US_SEARCH_CATEGORIES.filter((c) => {
      const hay = `${c.name} ${c.slug} ${c.keyword}`.toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });

    const shapes = US_SEARCH_SHAPES.filter((s) =>
      tokens.every((t) => `${s.name} ${s.slug}`.toLowerCase().includes(t))
    );

    const styles = US_CORE_STYLES.filter((st) =>
      tokens.every((t) => `${st.name} ${st.slug}`.toLowerCase().includes(t))
    );

    return {
      matchedCategories: cats.slice(0, 4),
      matchedShapes: shapes.slice(0, 4),
      matchedStyles: styles.slice(0, 4),
    };
  }, [trimmedQuery]);

  if (!isOpen) return null;

  const handleQueryChange = (value: string) => {
    setSearchTerm(value);
    if (value.trim().length >= 2) {
      setIsSearching(true);
    } else {
      setMatchedProducts([]);
      setIsSearching(false);
    }
  };

  const hasSidebarMatches =
    matchedCategories.length > 0 ||
    matchedShapes.length > 0 ||
    matchedStyles.length > 0;
  const visibleProducts = trimmedQuery.length >= 2 ? matchedProducts : [];
  const hasAnyResults = hasSidebarMatches || visibleProducts.length > 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-velvet-noir/45 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Full-Width Luxury Top Search Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search fine jewelry"
        className="fixed top-0 left-0 w-full z-[101] bg-pure-white border-b border-border-pearl shadow-[0_24px_60px_rgba(22,8,18,0.22)]"
      >
        {/* Top Search Bar Row */}
        <div className="border-b border-border-pearl bg-pearl/75">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 h-20 flex items-center gap-3 sm:gap-4">
            <Search className="w-5 h-5 text-plum-noir shrink-0 stroke-[1.75]" />
            <input
              ref={inputRef}
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search solitaire rings, oval cut, tennis bracelets, 14K yellow gold..."
              className="flex-1 bg-transparent font-inter text-[15px] sm:text-[17px] text-ink placeholder:text-muted/60 focus:outline-none min-w-0"
            />

            {searchTerm ? (
              <button
                type="button"
                onClick={() => {
                  handleQueryChange("");
                  inputRef.current?.focus();
                }}
                className="px-2.5 py-1 rounded-[3px] border border-border-pearl bg-pure-white font-inter text-[10px] uppercase tracking-[1.4px] text-muted hover:text-ink hover:border-plum-noir transition-colors shrink-0"
              >
                Clear
              </button>
            ) : (
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-[3px] border border-border-pearl bg-pure-white font-inter text-[10px] tracking-[1.2px] text-muted/70 uppercase shrink-0">
                ESC
              </span>
            )}

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close search"
              className="p-2 text-muted hover:text-ink transition-colors shrink-0"
            >
              <X className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
            {!searchTerm.trim() ? (
              /* Pre-Typing Discovery State */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left: Popular Queries & Diamond Shapes */}
                <div className="lg:col-span-4 space-y-7">
                  <div>
                    <h2 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir mb-3.5">
                      Popular Searches
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {US_POPULAR_QUERIES.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => handleQueryChange(q)}
                          className="px-3.5 py-2 rounded-full bg-pearl border border-border-pearl hover:border-plum-noir font-inter text-[11px] text-ink transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border-pearl">
                    <h2 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir mb-3.5">
                      Shop by Diamond Shape
                    </h2>
                    <div className="grid grid-cols-2 gap-2">
                      {US_SEARCH_SHAPES.slice(0, 6).map((shape) => (
                        <Link
                          key={shape.slug}
                          href={`/shop?shape=${shape.slug}`}
                          onClick={handleClose}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-[4px] bg-pure-white border border-border-pearl hover:border-plum-noir hover:bg-pearl transition-colors"
                        >
                          <StoneShapeIcon
                            shapeId={shape.slug}
                            className="w-4 h-4 text-plum-noir shrink-0"
                            strokeWidth={1.3}
                          />
                          <span className="font-inter text-[12px] text-ink">
                            {shape.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: 4 Trending / Featured Pieces */}
                <div className="lg:col-span-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir">
                      Trending Signatures
                    </h2>
                    <Link
                      href="/shop"
                      onClick={handleClose}
                      className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[1.4px] text-ink hover:text-plum-noir transition-colors"
                    >
                      Explore All Jewelry
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {trendingProducts.slice(0, 4).map((product) => (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        onClick={handleClose}
                        className="group flex flex-col bg-pure-white border border-border-pearl hover:border-plum-noir rounded-[4px] overflow-hidden transition-all"
                      >
                        <div className="relative aspect-square bg-pearl overflow-hidden">
                          <MediaImage
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 45vw, 200px"
                            transformWidth={380}
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-3">
                          <span className="block font-inter text-[9.5px] uppercase tracking-[1.3px] text-muted">
                            {product.category}
                          </span>
                          <p className="font-cormorant text-[16px] text-ink leading-snug line-clamp-1 mt-0.5">
                            {product.name}
                          </p>
                          <p className="font-inter font-medium text-[12px] text-plum-noir mt-1">
                            {formatFromUsd(product.priceUsd)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : isWaitingDebounce ? (
              /* Quiet transition while typing before debounce settles */
              <div className="py-12 flex justify-center items-center">
                <div className="w-5 h-5 border-2 border-border-pearl border-t-plum-noir rounded-full animate-spin" />
              </div>
            ) : !hasAnyResults ? (
              /* Clean Zero-Results Recovery */
              <div className="py-10 text-center max-w-lg mx-auto">
                <p className="font-cormorant text-[28px] text-ink font-normal">
                  No pieces matched &ldquo;{searchTerm.trim()}&rdquo;
                </p>
                <p className="font-inter font-light text-[13px] text-muted mt-1.5 mb-6">
                  Try searching by shape (Oval, Emerald), setting (Hidden Halo,
                  Cathedral), or metal (14K Gold). Or let our atelier craft what
                  you have in mind.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleQueryChange("");
                      inputRef.current?.focus();
                    }}
                    className="px-5 py-3 border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] uppercase tracking-[1.5px] rounded-[2px] transition-colors"
                  >
                    Clear Search
                  </button>
                  <Link
                    href="/custom-order"
                    onClick={handleClose}
                    className="px-5 py-3 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.5px] rounded-[2px] transition-colors"
                  >
                    Start a Custom Design
                  </Link>
                </div>
              </div>
            ) : (
              /* Multi-Field Results Grid */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {hasSidebarMatches && (
                  <div className="lg:col-span-4 space-y-6">
                    {matchedCategories.length > 0 && (
                      <div>
                        <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir mb-3">
                          Categories
                        </h3>
                        <div className="space-y-2">
                          {matchedCategories.map((cat) => (
                            <Link
                              key={cat.slug}
                              href={`/shop?category=${cat.slug}`}
                              onClick={handleClose}
                              className="flex items-center gap-3.5 p-2 rounded-[4px] border border-border-pearl hover:border-plum-noir hover:bg-pearl transition-colors"
                            >
                              <div className="relative w-11 h-11 rounded-[3px] bg-pearl overflow-hidden shrink-0">
                                <MediaImage
                                  src={cat.image}
                                  alt={cat.name}
                                  fill
                                  sizes="44px"
                                  transformWidth={120}
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="font-inter font-medium text-[13px] text-ink truncate">
                                  {cat.name}
                                </p>
                                <p className="font-inter font-light text-[11px] text-muted">
                                  Browse collection
                                </p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-muted shrink-0 mr-1" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchedShapes.length > 0 && (
                      <div>
                        <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir mb-3">
                          Diamond Shapes
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {matchedShapes.map((shape) => (
                            <Link
                              key={shape.slug}
                              href={`/shop?shape=${shape.slug}`}
                              onClick={handleClose}
                              className="inline-flex items-center gap-2 px-3 py-2 rounded-[4px] border border-border-pearl bg-pearl/70 hover:border-plum-noir font-inter text-[12px] text-ink transition-colors"
                            >
                              <StoneShapeIcon
                                shapeId={shape.slug}
                                className="w-4 h-4 text-plum-noir"
                                strokeWidth={1.3}
                              />
                              <span>{shape.name} Cut</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {matchedStyles.length > 0 && (
                      <div>
                        <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir mb-3">
                          Setting Styles
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {matchedStyles.map((st) => (
                            <Link
                              key={st.slug}
                              href={`/shop?setting_style=${st.slug}`}
                              onClick={handleClose}
                              className="px-3 py-1.5 rounded-full border border-border-pearl bg-pure-white hover:border-plum-noir font-inter text-[11px] text-ink transition-colors"
                            >
                              {st.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div
                  className={
                    hasSidebarMatches ? "lg:col-span-8" : "lg:col-span-12"
                  }
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <h3 className="font-inter font-semibold text-[10px] tracking-[2px] uppercase text-plum-noir">
                      Matching Pieces ({visibleProducts.length})
                    </h3>
                    <Link
                      href="/shop"
                      onClick={handleClose}
                      className="inline-flex items-center gap-1 font-inter text-[11px] uppercase tracking-[1.4px] text-ink hover:text-plum-noir"
                    >
                      View All Shop
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {visibleProducts.length > 0 ? (
                    <div
                      className={`grid gap-4 ${
                        hasSidebarMatches
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      }`}
                    >
                      {visibleProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/shop/${product.slug}`}
                          onClick={handleClose}
                          className="group flex items-center gap-4 p-3 rounded-[6px] border border-border-pearl bg-pure-white hover:border-plum-noir hover:bg-pearl/60 transition-all"
                        >
                          <div className="relative w-[72px] h-[72px] rounded-[4px] bg-pearl shrink-0 overflow-hidden">
                            <MediaImage
                              src={product.imageUrl}
                              alt={product.name}
                              fill
                              sizes="72px"
                              transformWidth={180}
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="block font-inter text-[9.5px] uppercase tracking-[1.4px] text-muted">
                              {product.category}
                            </span>
                            <h4 className="font-cormorant text-[18px] text-ink leading-snug line-clamp-1 group-hover:text-plum-noir transition-colors">
                              {product.name}
                            </h4>
                            <p className="font-inter font-semibold text-[13px] text-plum-noir mt-1">
                              {formatFromUsd(product.priceUsd)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="font-inter font-light text-[13px] text-muted py-4">
                      Select one of the matching categories or cuts on the left
                      to browse all styles.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
