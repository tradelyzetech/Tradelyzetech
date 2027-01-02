"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ShieldCheck,
  ArrowRight,
  Check,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import type { ProductView } from "@/lib/catalog";
import { getDefaultProductVariant } from "@/lib/pricing";
import { useWishlist } from "@/lib/wishlist";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { ProductCard } from "@/components/shop/ProductCard";

const DISCOVERY_SHORTCUTS = [
  { label: "Engagement Rings", href: "/shop?category=rings" },
  { label: "Diamond Studs", href: "/shop?category=earrings" },
  { label: "Tennis Bracelets", href: "/shop?category=bracelets" },
  { label: "Pendants & Necklaces", href: "/shop?category=necklaces" },
];

interface WishlistClientProps {
  allProducts: ProductView[];
  featuredProducts: ProductView[];
}

export default function WishlistClient({
  allProducts,
  featuredProducts,
}: WishlistClientProps) {
  const { ids: wishlistIds, toggleWishlist } = useWishlist();
  const { addItem, openDrawer } = useCart();
  const { formatFromUsd } = useCurrency();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [confirmClear, setConfirmClear] = useState(false);
  const [movedAllNotice, setMovedAllNotice] = useState(false);

  const products = useMemo(() => {
    const idSet = new Set(wishlistIds.map(String));
    return allProducts.filter((p) => idSet.has(String(p.id)));
  }, [allProducts, wishlistIds]);

  const savedCategories = useMemo(() => {
    const set = new Set(
      products.map((p) => String(p.category || "").trim()).filter(Boolean)
    );
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter(
      (p) =>
        String(p.category || "").toLowerCase() ===
        selectedCategory.toLowerCase()
    );
  }, [products, selectedCategory]);

  const totalSavedValueUsd = useMemo(() => {
    return products.reduce((sum, p) => sum + (Number(p.livePriceUsd) || 0), 0);
  }, [products]);

  const handleClearWishlist = () => {
    products.forEach((p) => toggleWishlist(p.id));
    setConfirmClear(false);
    setSelectedCategory("all");
  };

  const handleMoveAllToBag = () => {
    const inStockItems = products.filter((p) => p.stockQuantity > 0);
    const itemsToMove = inStockItems.length > 0 ? inStockItems : products;

    itemsToMove.forEach((product) => {
      const defaultVariant = getDefaultProductVariant(product);
      const firstMetal =
        product.colourVariants?.[0]?.name ||
        product.colourOptions?.[0]?.name ||
        product.metalType ||
        null;
      addItem({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        sku: product.sku,
        imageUrl:
          product.colourVariants?.[0]?.images?.[0] || product.images[0] || null,
        unitPriceUsd: product.livePriceUsd,
        selectedSize: defaultVariant.size || null,
        selectedColour: firstMetal,
        selectedKarat: defaultVariant.karat || product.karat,
        selectedShape: defaultVariant.shape || null,
        selectedDiamondWeight: defaultVariant.carat || null,
        quantity: 1,
      });
    });

    setMovedAllNotice(true);
    setTimeout(() => setMovedAllNotice(false), 3000);
    openDrawer();
  };

  return (
    <div className="w-full bg-pure-white text-ink">
      {/* 1. Editorial Saved Edit Header */}
      <section className="w-full bg-pearl border-b border-border-pearl py-12 md:py-16 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <Heart className="w-3.5 h-3.5 text-plum-noir" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir">
                Saved Edit &bull; {BRAND_CONFIG.name}
              </span>
            </div>
            <h1 className="font-cormorant font-normal text-[40px] sm:text-[52px] text-ink leading-[1.06]">
              My Saved Jewelry
            </h1>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-muted mt-2.5 max-w-xl">
              Compare your favorite lab-grown diamond silhouettes, switch
              between 14K/18K gold tones, and move pieces seamlessly to your
              bag.
            </p>
          </div>

          {products.length > 0 ? (
            <div className="bg-pure-white border border-border-pearl rounded-[6px] px-6 py-4 flex flex-wrap items-center gap-6 shadow-[0_4px_18px_rgba(35,15,29,0.04)] shrink-0">
              <div>
                <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-muted">
                  Saved Pieces
                </span>
                <span className="block font-cormorant text-[26px] text-ink leading-none mt-1">
                  {products.length}{" "}
                  {products.length === 1 ? "Piece" : "Pieces"}
                </span>
              </div>
              <div
                className="w-[1px] h-9 bg-border-pearl"
                aria-hidden="true"
              />
              <div>
                <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-muted">
                  Estimated Total
                </span>
                <span className="block font-cormorant text-[26px] text-ink leading-none mt-1">
                  {formatFromUsd(totalSavedValueUsd)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleMoveAllToBag}
                className="inline-flex items-center gap-2 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-5 py-3.5 rounded-[2px] transition-colors"
              >
                {movedAllNotice ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Move All to Bag
                  </>
                )}
              </button>
            </div>
          ) : (
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-7 py-4 rounded-[2px] transition-colors self-start lg:self-auto"
            >
              Explore All Jewelry
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </section>

      {/* 2. Wishlist Grid or Empty Discovery */}
      <section className="bg-pure-white py-14 md:py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto w-full">
          {products.length > 0 ? (
            <div>
              {/* Smart Filter & Clear Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-border-pearl">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`px-4 py-2 rounded-full font-inter text-[11px] uppercase tracking-[1.3px] border transition-colors ${
                      selectedCategory === "all"
                        ? "bg-plum-noir text-pure-white border-plum-noir"
                        : "bg-pearl text-ink border-border-pearl hover:border-plum-noir"
                    }`}
                  >
                    All Saved ({products.length})
                  </button>
                  {savedCategories.length > 1 &&
                    savedCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 rounded-full font-inter text-[11px] uppercase tracking-[1.3px] border transition-colors ${
                          selectedCategory.toLowerCase() === cat.toLowerCase()
                            ? "bg-plum-noir text-pure-white border-plum-noir"
                            : "bg-pearl text-ink border-border-pearl hover:border-plum-noir"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                </div>

                {/* Two-step Clear Saved List */}
                <div className="flex items-center gap-3">
                  {!confirmClear ? (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.4px] text-muted hover:text-ink transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear Saved List
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 bg-pearl border border-plum-noir/40 rounded-[4px] px-3 py-1.5">
                      <span className="font-inter text-[11px] text-ink">
                        Remove all {products.length}?
                      </span>
                      <button
                        type="button"
                        onClick={handleClearWishlist}
                        className="font-inter text-[11px] font-semibold uppercase tracking-[1px] text-red-700 hover:underline"
                      >
                        Yes, Clear
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="font-inter text-[11px] text-muted hover:text-ink"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Responsive Product Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <div className="mt-14 pt-8 border-t border-border-pearl flex flex-wrap items-center justify-between gap-4">
                <p className="font-inter font-light text-[13px] text-muted">
                  Tip: Tap the heart icon on any card to adjust your edit, or
                  select a metal swatch to preview White, Yellow, or Rose Gold.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] uppercase tracking-[1.6px] px-6 py-3.5 rounded-[2px] transition-colors"
                >
                  Continue Browsing
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            /* Empty State + Live Signature Pieces */
            <div className="space-y-16">
              <div className="bg-pearl border border-border-pearl rounded-[8px] py-12 px-6 text-center max-w-2xl mx-auto">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-pure-white border border-plum-noir/25 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-plum-noir stroke-[1.5]" />
                </div>
                <h2 className="font-cormorant text-[32px] sm:text-[36px] text-ink font-normal mb-2">
                  Your Saved Edit Is Empty
                </h2>
                <p className="font-inter font-light text-[14px] sm:text-[15px] text-muted max-w-md mx-auto mb-7">
                  Tap the heart icon on any ring, earring, or bracelet to
                  compare settings side by side here.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {DISCOVERY_SHORTCUTS.map((sc) => (
                    <Link
                      key={sc.href}
                      href={sc.href}
                      className="px-4 py-2 rounded-full bg-pure-white border border-border-pearl hover:border-plum-noir font-inter text-[11px] uppercase tracking-[1.2px] text-ink transition-colors"
                    >
                      {sc.label}
                    </Link>
                  ))}
                </div>
              </div>

              {featuredProducts.length > 0 && (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                    <div>
                      <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir block mb-2">
                        Curated Signatures
                      </span>
                      <h3 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-ink leading-tight">
                        Start Saving From Our Latest Pieces
                      </h3>
                    </div>
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-ink hover:text-plum-noir transition-colors"
                    >
                      View Full Catalog
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                    {featuredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 3. Concierge & Custom Order Bridge Above Footer */}
      <section className="w-full bg-pearl border-t border-border-pearl py-14 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-full bg-plum-noir text-pure-white flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h2 className="font-cormorant text-[26px] sm:text-[28px] text-ink leading-tight">
                Comparing Two Settings or Gold Tones?
              </h2>
              <p className="font-inter font-light text-[13px] sm:text-[14px] text-muted leading-relaxed mt-1">
                Need a saved solitaire in another diamond carat, custom US/CA
                ring size, or hidden halo variation? All qualifying orders
                include insured signature delivery and 30-day complimentary
                returns.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/custom-order"
              className="inline-flex items-center justify-center bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-6 py-4 rounded-[2px] transition-colors"
            >
              Customize a Saved Piece
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] uppercase tracking-[1.8px] px-6 py-4 rounded-[2px] transition-colors"
            >
              Ask Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
