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
  const displayImage = variantMatch?.images?.[0] || product.images[0] || null;
  const hasSavings =
    product.comparePriceUsd !== null &&
    product.comparePriceUsd > product.livePriceUsd;

  return (
    <article className="group flex flex-col bg-pure-white">
      <Link
        href={`/shop/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden border border-border-pearl bg-pearl transition-colors group-hover:border-plum-noir"
      >
        <MediaImage
          src={displayImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          transformWidth={640}
          fallbackLabel={product.category}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.isFeatured ? (
          <span className="absolute left-3 top-3 bg-plum-noir px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-pure-white">
            Signature
          </span>
        ) : null}

        {product.stockQuantity <= 0 ? (
          <span className="absolute bottom-3 left-3 bg-velvet-noir/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-pure-white">
            Made to Order
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col pt-4">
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
          className="mt-1.5 font-serif text-xl font-normal leading-snug text-ink group-hover:text-plum-noir transition-colors"
        >
          {product.name}
        </Link>

        <div className="mt-auto flex items-baseline gap-2.5 pt-2.5">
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
