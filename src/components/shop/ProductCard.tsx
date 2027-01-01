"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProductView } from "@/lib/catalog";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";

interface ProductCardProps {
  product: ProductView;
}

export function ProductCard({ product }: ProductCardProps) {
  const { formatFromUsd } = useCurrency();
  const [activeColour, setActiveColour] = useState(
    product.colourOptions[0]?.name || ""
  );

  const variantMatch = product.colourVariants.find(
    (v) => v.name.toLowerCase() === activeColour.toLowerCase()
  );
  const primaryImage = variantMatch?.images?.[0] || product.images[0] || null;
  const secondaryImage = variantMatch?.images?.[1] || product.images[1] || null;

  const hasSavings =
    product.comparePriceUsd !== null &&
    product.comparePriceUsd > product.livePriceUsd;
  const savingsPct = hasSavings
    ? Math.round(
        ((product.comparePriceUsd! - product.livePriceUsd) /
          product.comparePriceUsd!) *
          100
      )
    : 0;

  return (
    <article className="group flex h-full flex-col border border-border-pearl bg-pure-white transition-colors hover:border-plum-noir">
      <Link
        href={`/shop/${product.slug}`}
        className="relative aspect-[5/4] w-full overflow-hidden bg-pearl"
      >
        <MediaImage
          src={primaryImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          transformWidth={680}
          fallbackLabel={product.category}
          className={`object-cover transition-all duration-700 ${
            secondaryImage
              ? "group-hover:opacity-0 group-hover:scale-105"
              : "group-hover:scale-105"
          }`}
        />

        {secondaryImage ? (
          <MediaImage
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            transformWidth={680}
            className="object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
          />
        ) : null}

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {hasSavings && savingsPct > 0 ? (
            <span className="bg-plum-noir px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-pure-white">
              Save {savingsPct}%
            </span>
          ) : product.isFeatured ? (
            <span className="bg-velvet-noir/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-pure-white">
              Signature
            </span>
          ) : null}
        </div>

        {product.stockQuantity <= 0 ? (
          <span className="absolute bottom-3 left-3 bg-velvet-noir/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-pure-white">
            Made to Order
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
            {product.karat} · {product.category}
          </p>
          {product.colourOptions.length > 1 ? (
            <div className="flex items-center gap-1.5" aria-label="Metal colours">
              {product.colourOptions.slice(0, 4).map((opt) => (
                <button
                  key={opt.name}
                  type="button"
                  title={opt.name}
                  aria-label={`Select ${opt.name}`}
                  onClick={() => setActiveColour(opt.name)}
                  className={`h-3.5 w-3.5 rounded-full border transition-all ${
                    activeColour === opt.name
                      ? "border-plum-noir ring-1 ring-plum-noir ring-offset-1"
                      : "border-border-pearl"
                  }`}
                  style={{ backgroundColor: opt.hex || "#d9d9d9" }}
                />
              ))}
            </div>
          ) : null}
        </div>

        <Link
          href={`/shop/${product.slug}`}
          className="mt-2 font-serif text-xl font-normal leading-snug text-ink group-hover:text-plum-noir transition-colors line-clamp-2"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-baseline gap-2.5 pt-3">
          <span className="text-sm font-semibold text-plum-noir">
            {formatFromUsd(product.livePriceUsd)}
          </span>
          {hasSavings ? (
            <span className="text-xs text-muted line-through">
              {formatFromUsd(product.comparePriceUsd!)}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
