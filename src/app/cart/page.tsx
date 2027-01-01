"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";

export default function CartPage() {
  const { items, subtotalUsd, updateQuantity, removeItem } = useCart();
  const { currency, formatFromUsd } = useCurrency();

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-14">
      <div className="border-b border-border-pearl pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
          Shopping Bag
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Your Selections
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 border border-border-pearl bg-pearl px-6 py-20 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-plum-noir stroke-[1.25] mb-4" />
          <p className="font-serif text-3xl text-ink">Your bag is empty</p>
          <p className="mt-2 text-sm text-muted">
            Discover certified lab-grown diamond jewelry with insured USA &amp;
            Canada shipping.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
          >
            <span>Explore Collection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_340px]">
          <ul className="space-y-6">
            {items.map((item) => (
              <li
                key={item.key}
                className="flex gap-5 border-b border-border-pearl pb-6"
              >
                <Link
                  href={`/shop/${item.slug}`}
                  className="relative h-28 w-24 shrink-0 overflow-hidden bg-pearl border border-border-pearl"
                >
                  <MediaImage
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="96px"
                    transformWidth={240}
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/shop/${item.slug}`}
                        className="font-serif text-2xl text-ink hover:text-plum-noir"
                      >
                        {item.name}
                      </Link>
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
                        <p className="mt-1 text-xs italic text-plum-noir">
                          Engraving: &ldquo;{item.engravingText}&rdquo; (
                          {item.engravingFont})
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="p-1.5 text-muted hover:text-plum-noir"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <div className="inline-flex items-center border border-border-pearl">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="px-3 py-1.5 hover:bg-pearl"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-4 text-xs font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.key, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="px-3 py-1.5 hover:bg-pearl"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-plum-noir">
                      {formatFromUsd(item.unitPriceUsd * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit border border-border-pearl bg-pearl p-6 space-y-5">
            <h2 className="font-serif text-2xl text-ink">Order Summary</h2>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Estimated Subtotal ({currency})</span>
              <span className="font-semibold text-plum-noir">
                {formatFromUsd(subtotalUsd)}
              </span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Final total, promo discounts, and insured shipping are verified
              server-side at checkout using live rates.
            </p>
            <Link
              href="/checkout"
              className="block w-full bg-plum-noir py-3.5 text-center text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors"
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
