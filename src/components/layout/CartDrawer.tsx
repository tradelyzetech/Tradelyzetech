"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotalUsd,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();
  const { formatFromUsd, currency } = useCurrency();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isDrawerOpen) closeDrawer();
    };
    if (isDrawerOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-velvet-noir/45 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Slide-out Drawer Panel */}
      <aside
        className="relative z-10 w-full max-w-[430px] h-dvh bg-pure-white border-l border-border-pearl shadow-2xl flex flex-col justify-between"
        aria-label="Shopping Bag"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-border-pearl flex items-center justify-between bg-pure-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-[18px] h-[18px] text-ink stroke-[1.5]" />
            <h2 className="font-serif text-[22px] text-ink font-normal tracking-wide">
              Your Bag{" "}
              <span className="font-inter text-[12px] text-muted font-normal">
                ({itemCount})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-1.5 text-muted hover:text-ink transition-colors"
            aria-label="Close bag"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Complimentary Shipping Trust Strip */}
        <div className="bg-pearl px-6 py-2.5 border-b border-border-pearl flex items-center justify-center gap-2 text-[11px] font-inter font-medium text-ink">
          <Truck className="w-3.5 h-3.5 text-plum-noir stroke-[1.6]" />
          <span>Complimentary Insured USA &amp; Canada Shipping &amp; Gift Box</span>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-border-pearl custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-pearl border border-border-pearl flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-plum-noir stroke-[1.5]" />
              </div>
              <p className="font-serif text-[22px] text-ink mb-2">
                Your bag is empty
              </p>
              <p className="font-inter text-[13px] font-light text-muted mb-6 max-w-[260px]">
                Discover IGI &amp; GIA certified lab-grown diamond jewelry
                crafted for everyday moments.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="px-7 py-3.5 bg-plum-noir text-pure-white font-inter text-[11px] font-medium uppercase tracking-[2px] hover:bg-velvet-noir transition-colors"
              >
                Explore Fine Jewelry
              </Link>
            </div>
          ) : (
            items.map((item) => {
              const details = [
                item.selectedKarat,
                item.selectedColour,
                item.selectedShape
                  ? item.selectedShape.charAt(0).toUpperCase() +
                    item.selectedShape.slice(1)
                  : null,
                item.selectedDiamondWeight,
                item.selectedSize ? `US ${item.selectedSize}` : null,
              ].filter(Boolean);

              return (
                <div key={item.key} className="py-5 flex gap-4 relative">
                  <Link
                    href={`/shop/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative w-20 h-20 flex-shrink-0 bg-pearl border border-border-pearl overflow-hidden"
                  >
                    <MediaImage
                      src={item.imageUrl || null}
                      alt={item.name}
                      fill
                      sizes="80px"
                      transformWidth={200}
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 pr-6 flex flex-col justify-between">
                    <div>
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={closeDrawer}
                        className="font-inter font-medium text-[13.5px] text-ink hover:text-plum-noir transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      {details.length > 0 && (
                        <p className="font-inter text-[11px] text-muted mt-1 leading-snug">
                          {details.join(" • ")}
                        </p>
                      )}
                      {item.engravingText && (
                        <p className="font-inter text-[11px] text-plum-noir bg-pearl border border-border-pearl px-2 py-0.5 rounded inline-block mt-1.5">
                          Engraved: &ldquo;{item.engravingText}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2.5 border border-border-pearl bg-pure-white px-2 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="text-ink hover:text-plum-noir disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-inter text-[12px] font-medium w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="text-ink hover:text-plum-noir"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-inter font-semibold text-[14px] text-plum-noir">
                        {formatFromUsd(item.unitPriceUsd * item.quantity)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    className="absolute top-5 right-0 p-1 text-muted/70 hover:text-ink transition-colors"
                    aria-label="Remove item"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary & CTAs */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-border-pearl bg-pearl space-y-4">
            <div className="space-y-1.5 font-inter">
              <div className="flex justify-between items-center text-[13px] text-muted">
                <span>Insured USA &amp; Canada Delivery</span>
                <span className="font-semibold text-plum-noir">
                  {subtotalUsd >= 500 ? "FREE" : "Calc. at checkout"}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-1">
                <span className="text-[15px] font-medium text-ink">
                  Estimated Subtotal ({currency})
                </span>
                <span className="text-[20px] font-semibold text-plum-noir">
                  {formatFromUsd(subtotalUsd)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="w-full h-12 bg-plum-noir text-pure-white font-inter font-medium text-[11px] uppercase tracking-[2px] flex items-center justify-center gap-2 hover:bg-velvet-noir transition-colors shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/cart"
                onClick={closeDrawer}
                className="w-full h-10 bg-pure-white border border-plum-noir/35 text-ink font-inter font-medium text-[11px] uppercase tracking-[1.8px] flex items-center justify-center hover:border-plum-noir transition-colors"
              >
                View Full Bag
              </Link>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] font-inter text-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-plum-noir" />
              <span>30-Day Free Returns &amp; Lifetime Warranty</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
