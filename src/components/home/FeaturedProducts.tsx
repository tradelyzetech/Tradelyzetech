"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductView } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

const LENSES = [
  { key: "all", label: "All Bestsellers" },
  { key: "offers", label: "Seasonal Offers" },
  { key: "bridal", label: "Engagement & Bridal" },
  { key: "everyday", label: "Everyday Fine" },
] as const;

type LensKey = (typeof LENSES)[number]["key"];

export function FeaturedProducts({ products }: { products: ProductView[] }) {
  const [lens, setLens] = useState<LensKey>("all");

  const filtered = useMemo(() => {
    switch (lens) {
      case "offers":
        return products.filter(
          (p) => p.comparePriceUsd !== null && p.comparePriceUsd > p.livePriceUsd
        );
      case "bridal":
        return products.filter((p) =>
          ["rings", "sets"].includes(p.category.toLowerCase())
        );
      case "everyday":
        return products.filter((p) =>
          ["earrings", "necklaces", "pendants", "bracelets", "bangles"].includes(
            p.category.toLowerCase()
          )
        );
      default:
        return products;
    }
  }, [products, lens]);

  return (
    <section className="w-full bg-pure-white py-14 md:py-20 px-4 sm:px-6 lg:px-8 xl:px-10">
      <div className="flex flex-col gap-5 border-b border-border-pearl pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            Signature Atelier Edit
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink">
            Bestselling Creations
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {LENSES.map((item) => {
            const active = lens === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setLens(item.key)}
                className={`border px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "border-plum-noir bg-plum-noir text-pure-white"
                    : "border-border-pearl bg-pure-white text-ink hover:border-plum-noir"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2.5 border border-plum-noir px-9 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
        >
          <span>Explore Full Collection</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
