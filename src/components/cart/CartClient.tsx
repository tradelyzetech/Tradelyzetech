"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  Heart,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Award,
  RotateCcw,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import type { ProductView } from "@/lib/catalog";
import { useCart, type CartItem } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useWishlist } from "@/lib/wishlist";
import { MediaImage } from "@/components/media/MediaImage";
import { ProductCard } from "@/components/shop/ProductCard";

const DISCOVERY_SHORTCUTS = [
  { label: "Engagement Rings", href: "/shop?category=rings" },
  { label: "Diamond Studs", href: "/shop?category=earrings" },
  { label: "Tennis Bracelets", href: "/shop?category=bracelets" },
  { label: "Necklaces & Pendants", href: "/shop?category=necklaces" },
];

const PAYMENT_BADGES = ["VISA", "MASTERCARD", "AMEX", "PAYPAL", "CASHFREE"];

interface CartClientProps {
  catalogProducts: ProductView[];
}

export default function CartClient({ catalogProducts }: CartClientProps) {
  const { items, itemCount, subtotalUsd, updateQuantity, removeItem } =
    useCart();
  const { currency, formatFromUsd } = useCurrency();
  const { ids: wishlistIds, isWishlisted, toggleWishlist } = useWishlist();

  const [savedNotice, setSavedNotice] = useState("");

  const handleSaveForLater = (item: CartItem) => {
    if (!isWishlisted(item.productId)) {
      toggleWishlist(item.productId);
    }
    removeItem(item.key);
    setSavedNotice(`Saved "${item.name}" to your Saved Edit.`);
    setTimeout(() => setSavedNotice(""), 4000);
  };

  const { shelfTitle, shelfEyebrow, shelfItems } = useMemo(() => {
    const inCartProductIds = new Set(items.map((i) => String(i.productId)));
    const savedOutsideBag = catalogProducts.filter(
      (p) =>
        wishlistIds.includes(String(p.id)) &&
        !inCartProductIds.has(String(p.id))
    );

    if (savedOutsideBag.length > 0 && items.length > 0) {
      const fill = catalogProducts.filter(
        (p) =>
          !inCartProductIds.has(String(p.id)) &&
          !savedOutsideBag.some((s) => String(s.id) === String(p.id))
      );
      return {
        shelfEyebrow: "Saved Edit",
        shelfTitle: "From Your Saved Wishlist",
        shelfItems: [...savedOutsideBag, ...fill].slice(0, 4),
      };
    }

    const available = catalogProducts.filter(
      (p) => !inCartProductIds.has(String(p.id))
    );
    return {
      shelfEyebrow:
        items.length === 0 ? "Curated Signatures" : "Complete Your Stack",
      shelfTitle:
        items.length === 0
          ? "Signature Pieces Ready to Explore"
          : "Pairs Effortlessly With Your Selection",
      shelfItems: available.slice(0, 4),
    };
  }, [catalogProducts, items, wishlistIds]);

  return (
    <div className="w-full bg-pure-white text-ink">
      {/* 1. Editorial Bag Masthead + 3-Step Checkout Tracker */}
      <section className="w-full bg-pearl border-b border-border-pearl py-10 md:py-14 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-2.5">
              <ShoppingBag className="w-3.5 h-3.5 text-plum-noir" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir">
                {BRAND_CONFIG.name} &bull; Shopping Bag
              </span>
            </div>
            <h1 className="font-cormorant font-normal text-[38px] sm:text-[48px] text-ink leading-[1.08]">
              Your Shopping Bag
            </h1>
            <p className="font-inter font-light text-[14px] text-muted mt-1.5">
              {items.length > 0
                ? `${itemCount} ${itemCount === 1 ? "piece" : "pieces"} reserved — crafted to order with insured USA & Canada delivery.`
                : "Handcrafted to order in 14K & 18K solid gold with IGI-certified lab-grown diamonds."}
            </p>
          </div>

          {/* 3-Step Checkout Journey Indicator */}
          <div
            className="inline-flex flex-nowrap items-center gap-2 sm:gap-4 bg-pure-white border border-border-pearl rounded-[6px] px-3.5 sm:px-5 py-3 self-start lg:self-auto"
            aria-label="Checkout progress"
          >
            <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
              <span className="w-5 h-5 rounded-full bg-plum-noir text-pure-white font-inter text-[10px] font-semibold flex items-center justify-center shrink-0">
                1
              </span>
              <span className="font-inter text-[10px] sm:text-[11px] font-semibold uppercase tracking-[1px] sm:tracking-[1.2px] text-ink">
                Bag
              </span>
            </div>
            <span className="w-3 sm:w-4 h-[1px] bg-border-pearl shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1.5 sm:gap-2 opacity-50 whitespace-nowrap">
              <span className="w-5 h-5 rounded-full border border-ink/35 text-ink font-inter text-[10px] flex items-center justify-center shrink-0">
                2
              </span>
              <span className="font-inter text-[10px] sm:text-[11px] uppercase tracking-[1px] sm:tracking-[1.2px] text-ink">
                Delivery
              </span>
            </div>
            <span className="w-3 sm:w-4 h-[1px] bg-border-pearl shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1.5 sm:gap-2 opacity-50 whitespace-nowrap">
              <span className="w-5 h-5 rounded-full border border-ink/35 text-ink font-inter text-[10px] flex items-center justify-center shrink-0">
                3
              </span>
              <span className="font-inter text-[10px] sm:text-[11px] uppercase tracking-[1px] sm:tracking-[1.2px] text-ink">
                Payment
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bag Content */}
      <section className="py-12 md:py-16 px-6 sm:px-10 lg:px-12 bg-pure-white">
        <div className="max-w-[1280px] mx-auto w-full">
          {savedNotice ? (
            <div className="mb-8 bg-pearl border border-plum-noir/30 rounded-[6px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-inter text-[13px] text-ink">
                {savedNotice}
              </span>
              <Link
                href="/wishlist"
                className="font-inter text-[11px] font-semibold uppercase tracking-[1.4px] text-plum-noir hover:underline"
              >
                View Saved Edit &rarr;
              </Link>
            </div>
          ) : null}

          {items.length === 0 ? (
            /* Empty Bag State */
            <div className="bg-pearl border border-border-pearl rounded-[8px] py-12 px-6 text-center max-w-2xl mx-auto">
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-pure-white border border-plum-noir/25 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-plum-noir stroke-[1.5]" />
              </div>
              <h2 className="font-cormorant text-[32px] sm:text-[36px] text-ink font-normal mb-2">
                Your Shopping Bag Is Empty
              </h2>
              <p className="font-inter font-light text-[14px] sm:text-[15px] text-muted max-w-md mx-auto mb-7">
                Explore IGI-certified engagement rings, diamond studs, and solid
                14K gold bracelets—or jump back to your Saved Edit.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
                >
                  Explore Fine Jewelry
                </Link>
                <Link
                  href="/wishlist"
                  className="inline-flex items-center justify-center gap-2 border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] tracking-[1.8px] uppercase px-7 py-4 rounded-[2px] transition-colors"
                >
                  <Heart className="w-3.5 h-3.5" />
                  Open Saved Edit
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-5 border-t border-border-pearl">
                {DISCOVERY_SHORTCUTS.map((sc) => (
                  <Link
                    key={sc.href}
                    href={sc.href}
                    className="px-3.5 py-1.5 rounded-full bg-pure-white border border-border-pearl hover:border-plum-noir font-inter text-[11px] uppercase tracking-[1.1px] text-ink transition-colors"
                  >
                    {sc.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            /* Populated Bag Split Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Detailed Line Items (7 cols) */}
              <div className="lg:col-span-7 divide-y divide-border-pearl border-t border-b border-border-pearl">
                {items.map((item) => {
                  const specs = [
                    {
                      label: "Size",
                      value: item.selectedSize
                        ? `US/CA ${item.selectedSize}`
                        : null,
                    },
                    { label: "Metal", value: item.selectedColour },
                    { label: "Karat", value: item.selectedKarat },
                    {
                      label: "Cut",
                      value: item.selectedShape
                        ? item.selectedShape.charAt(0).toUpperCase() +
                          item.selectedShape.slice(1)
                        : null,
                    },
                    { label: "Diamond", value: item.selectedDiamondWeight },
                  ].filter((s): s is { label: string; value: string } =>
                    Boolean(s.value)
                  );

                  return (
                    <div
                      key={item.key}
                      className="py-6 sm:py-7 flex flex-col sm:flex-row gap-5 sm:gap-6"
                    >
                      {/* Thumbnail */}
                      <Link
                        href={`/shop/${item.slug}`}
                        className="relative w-[100px] h-[100px] sm:w-[116px] sm:h-[116px] shrink-0 rounded-[4px] border border-border-pearl overflow-hidden bg-pearl"
                      >
                        <MediaImage
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="116px"
                          transformWidth={260}
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      {/* Item Details & Controls */}
                      <div className="flex-grow min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              {item.sku ? (
                                <span className="block font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir mb-1">
                                  SKU: {item.sku}
                                </span>
                              ) : null}
                              <h2 className="font-cormorant text-[22px] sm:text-[24px] text-ink leading-snug">
                                <Link
                                  href={`/shop/${item.slug}`}
                                  className="hover:text-plum-noir transition-colors"
                                >
                                  {item.name}
                                </Link>
                              </h2>
                            </div>

                            <span className="font-inter font-semibold text-[16px] text-ink shrink-0">
                              {formatFromUsd(item.unitPriceUsd * item.quantity)}
                            </span>
                          </div>

                          {/* Spec Badges */}
                          {specs.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {specs.map((spec) => (
                                <span
                                  key={spec.label}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-pearl border border-border-pearl font-inter text-[11px] text-ink"
                                >
                                  <span className="text-muted uppercase tracking-[0.8px] text-[10px]">
                                    {spec.label}:
                                  </span>
                                  <span className="font-medium">
                                    {spec.value}
                                  </span>
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Personalization Callout */}
                          {item.engravingText ? (
                            <div className="mt-3 inline-block bg-pearl border-l-2 border-plum-noir px-3 py-2 rounded-r-[4px]">
                              <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-plum-noir font-semibold">
                                Custom Engraving (
                                {item.engravingFont || "Standard"})
                              </span>
                              <span className="font-cormorant italic text-[16px] text-ink">
                                &ldquo;{item.engravingText}&rdquo;
                              </span>
                            </div>
                          ) : null}
                        </div>

                        {/* Quantity + Save for Later / Remove Row */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mt-5 pt-4 border-t border-border-pearl">
                          <div className="inline-flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              className="w-8 h-8 rounded-full border border-border-pearl bg-pure-white flex items-center justify-center text-ink hover:border-plum-noir transition-colors disabled:opacity-35"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-inter font-medium text-[13px] text-ink w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 1)
                              }
                              className="w-8 h-8 rounded-full border border-border-pearl bg-pure-white flex items-center justify-center text-ink hover:border-plum-noir transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-5">
                            <button
                              type="button"
                              onClick={() => handleSaveForLater(item)}
                              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.2px] text-muted hover:text-plum-noir transition-colors"
                            >
                              <Heart className="w-3.5 h-3.5" />
                              Save for Later
                            </button>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.2px] text-muted hover:text-red-700 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Sticky Order Summary (5 cols) */}
              <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-pearl border border-border-pearl rounded-[8px] p-7 sm:p-8 shadow-[0_8px_28px_rgba(35,15,29,0.04)]">
                <h2 className="font-inter font-semibold text-[11px] tracking-[2px] uppercase text-ink pb-4 border-b border-border-pearl">
                  Order Summary
                </h2>

                <div className="divide-y divide-border-pearl text-[14px] font-inter">
                  <div className="flex justify-between items-center py-3.5">
                    <span className="font-light text-muted">
                      Subtotal ({itemCount}{" "}
                      {itemCount === 1 ? "item" : "items"})
                    </span>
                    <span className="font-medium text-ink">
                      {formatFromUsd(subtotalUsd)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-3.5">
                    <span className="font-light text-muted">
                      Insured US &amp; CA Delivery
                    </span>
                    <span className="font-semibold text-plum-noir uppercase text-[12px] tracking-[1px]">
                      Free $500+
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-3.5">
                    <span className="font-light text-muted">
                      Velvet Box &amp; IGI Dossier
                    </span>
                    <span className="font-semibold text-plum-noir uppercase text-[12px] tracking-[1px]">
                      Included
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-3.5">
                    <span className="font-light text-muted">
                      Promo Code &amp; Tax
                    </span>
                    <span className="font-light text-muted text-[12px]">
                      Verified at next step
                    </span>
                  </div>
                </div>

                {/* Estimated Total */}
                <div className="pt-5 pb-2 border-t border-ink/15 flex items-baseline justify-between">
                  <span className="font-cormorant text-[24px] text-ink">
                    Estimated Total
                  </span>
                  <span className="font-inter font-bold text-[22px] text-ink">
                    {formatFromUsd(subtotalUsd)}
                  </span>
                </div>
                <p className="font-inter font-light text-[11px] text-muted text-right mb-6">
                  Prices shown in {currency} &bull; Re-verified server-side
                </p>

                {/* Checkout CTA */}
                <Link
                  href="/checkout"
                  className="w-full py-4 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[12px] tracking-[2px] uppercase rounded-[2px] transition-colors flex items-center justify-center gap-2 mb-3"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/shop"
                  className="block w-full text-center py-2.5 font-inter text-[11px] uppercase tracking-[1.6px] text-muted hover:text-ink transition-colors mb-6"
                >
                  Continue Shopping
                </Link>

                {/* Assurance & Payment Badges */}
                <div className="bg-pure-white border border-border-pearl rounded-[6px] p-4 space-y-2.5 text-[12px] font-inter font-light text-muted">
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-4 h-4 text-plum-noir shrink-0" />
                    <span>
                      Signature-required insured USA &amp; Canada shipping
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <RotateCcw className="w-4 h-4 text-plum-noir shrink-0" />
                    <span>
                      Complimentary 30-day returns &amp; 1st-year resizing
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-plum-noir shrink-0" />
                    <span>
                      Certified IGI/GIA diamonds &amp; solid 14K/18K gold
                    </span>
                  </div>
                  <div className="pt-2.5 mt-2 border-t border-border-pearl flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[1.2px] text-muted">
                      Accepted Payment
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {PAYMENT_BADGES.map((b) => (
                        <span
                          key={b}
                          className="px-2 py-0.5 rounded-[2px] border border-border-pearl bg-pearl font-inter text-[9px] font-semibold tracking-[0.8px] text-ink/80"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* 3. Live Product Recommendation / Saved Edit Shelf */}
          {shelfItems.length > 0 && (
            <div className="mt-20 pt-14 border-t border-border-pearl">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir block mb-2">
                    {shelfEyebrow}
                  </span>
                  <h2 className="font-cormorant font-normal text-[30px] sm:text-[36px] text-ink leading-tight">
                    {shelfTitle}
                  </h2>
                </div>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 font-inter font-medium text-[11px] uppercase tracking-[1.6px] text-ink hover:text-plum-noir transition-colors"
                >
                  Browse Full Collection
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
                {shelfItems.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Custom & Concierge Support Strip */}
      <section className="w-full bg-pearl border-t border-border-pearl py-12 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-plum-noir shrink-0 mt-0.5" />
            <div>
              <p className="font-cormorant text-[24px] text-ink leading-snug">
                Questions on sizing, custom carat, or delivery timing?
              </p>
              <p className="font-inter font-light text-[13px] text-muted mt-0.5">
                Our Concierge Desk replies within 24 hours across North American
                time zones.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/size-guide"
              className="px-5 py-3 border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
            >
              US &amp; CA Size Guide
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
            >
              Ask Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
