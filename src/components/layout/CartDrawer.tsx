"use client";

import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, Trash2, ShieldCheck } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { BRAND_CONFIG } from "@/config/brand";
import { MediaImage } from "@/components/media/MediaImage";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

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
  const { currency, formatFromUsd } = useCurrency();

  if (!isDrawerOpen) return null;

  const threshold = BRAND_CONFIG.shipping.freeShippingThresholdUsd;
  const remainingUsd = Math.max(0, threshold - subtotalUsd);
  const progressPct = Math.min(100, Math.round((subtotalUsd / threshold) * 100));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
      onClick={closeDrawer}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-pure-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-pearl px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4.5 w-4.5 text-plum-noir" />
            <h2 className="font-serif text-2xl font-normal text-ink">
              Your Bag
            </h2>
            <span className="rounded-full bg-plum-noir px-2 py-0.5 text-[11px] font-medium text-pure-white">
              {itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="p-1.5 text-muted hover:text-ink transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free insured shipping meter */}
        <div className="border-b border-border-pearl bg-pearl px-6 py-3.5">
          <p className="text-[11px] tracking-[0.06em] text-ink mb-2">
            {remainingUsd === 0 ? (
              <span className="font-medium text-plum-noir">
                Complimentary insured shipping unlocked!
              </span>
            ) : (
              <>
                Add{" "}
                <span className="font-semibold text-plum-noir">
                  {formatFromUsd(remainingUsd)}
                </span>{" "}
                more for complimentary insured express shipping.
              </>
            )}
          </p>
          <div className="h-1 w-full bg-border-pearl overflow-hidden">
            <div
              className="h-full bg-plum-noir transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pearl text-plum-noir mb-5">
                <ShoppingBag className="h-7 w-7 stroke-[1.25]" />
              </div>
              <p className="font-serif text-2xl text-ink mb-2">
                Your bag is empty
              </p>
              <p className="text-sm text-muted max-w-xs mb-7">
                Discover IGI &amp; GIA certified lab-grown diamond pieces made
                for life&apos;s defining moments.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="bg-plum-noir px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 border-b border-border-pearl pb-5 last:border-b-0"
                >
                  <Link
                    href={`/shop/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-24 w-20 shrink-0 overflow-hidden bg-pearl"
                  >
                    <MediaImage
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="80px"
                      transformWidth={200}
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={closeDrawer}
                        className="font-serif text-lg leading-snug text-ink hover:text-plum-noir transition-colors"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-muted hover:text-plum-noir transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {[
                        item.selectedKarat,
                        item.selectedColour,
                        item.selectedSize && `Size ${item.selectedSize}`,
                        item.selectedShape,
                        item.selectedDiamondWeight,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {item.engravingText ? (
                      <p className="mt-0.5 text-[11px] italic text-plum-noir">
                        Engraving: &ldquo;{item.engravingText}&rdquo;
                      </p>
                    ) : null}
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-border-pearl">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-ink hover:bg-pearl transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-medium text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-ink hover:bg-pearl transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-plum-noir">
                        {formatFromUsd(item.unitPriceUsd * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 ? (
          <div className="border-t border-border-pearl bg-pure-white px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-muted">
                Estimated Subtotal ({currency})
              </span>
              <span className="font-serif text-2xl text-ink">
                {formatFromUsd(subtotalUsd)}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="w-full bg-plum-noir py-3.5 text-center text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="w-full border border-plum-noir py-3 text-center text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
              >
                View Full Bag
              </Link>
            </div>
            <div className="flex items-center justify-between pt-1 text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-plum-noir" />
                Insured US &amp; Canada Shipping
              </span>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BRAND_CONFIG.name}, I need help with my shopping bag (${itemCount} item(s)).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-plum-noir"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
