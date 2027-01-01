"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { SlidersHorizontal, X, RotateCcw } from "lucide-react";
import type {
  CollectionView,
  ProductView,
  SettingStyleView,
} from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

interface ShopCatalogClientProps {
  products: ProductView[];
  collections: CollectionView[];
  settingStyles: SettingStyleView[];
}

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

const SHAPES = [
  "Round",
  "Oval",
  "Emerald",
  "Cushion",
  "Pear",
  "Radiant",
  "Marquise",
  "Princess",
  "Asscher",
];

export function ShopCatalogClient({
  products,
  collections,
  settingStyles,
}: ShopCatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [collectionSlug, setCollectionSlug] = useState(
    searchParams.get("collection") || ""
  );
  const [settingStyle, setSettingStyle] = useState(
    searchParams.get("style") || ""
  );
  const [shape, setShape] = useState(searchParams.get("shape") || "");
  const [karat, setKarat] = useState(searchParams.get("karat") || "");
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = useMemo(() => {
    const unique = new Set(products.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [products]);

  const karats = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      p.availableKarats.forEach((k) => set.add(k));
    });
    return Array.from(set);
  }, [products]);

  const activeCollectionId = useMemo(() => {
    if (!collectionSlug) return null;
    return collections.find((c) => c.slug === collectionSlug)?.id || null;
  }, [collectionSlug, collections]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (category !== "All") {
      list = list.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (activeCollectionId) {
      list = list.filter((p) => p.collectionIds.includes(activeCollectionId));
    }

    if (settingStyle) {
      list = list.filter(
        (p) =>
          (p.settingStyle || "").toLowerCase() === settingStyle.toLowerCase()
      );
    }

    if (shape) {
      const target = shape.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(target) ||
          (p.description || "").toLowerCase().includes(target) ||
          p.diamondPriceMatrix.some(
            (row) => row.shape.toLowerCase() === target
          )
      );
    }

    if (karat) {
      list = list.filter((p) =>
        p.availableKarats.some((k) => k.toLowerCase() === karat.toLowerCase())
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.livePriceUsd - b.livePriceUsd);
        break;
      case "price-desc":
        list.sort((a, b) => b.livePriceUsd - a.livePriceUsd);
        break;
      case "newest":
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      default:
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return list;
  }, [
    products,
    category,
    activeCollectionId,
    settingStyle,
    shape,
    karat,
    sort,
  ]);

  const hasFilters =
    category !== "All" ||
    Boolean(collectionSlug) ||
    Boolean(settingStyle) ||
    Boolean(shape) ||
    Boolean(karat);

  const resetFilters = () => {
    setCategory("All");
    setCollectionSlug("");
    setSettingStyle("");
    setShape("");
    setKarat("");
    setSort("featured");
    router.replace("/shop", { scroll: false });
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-12">
      {/* Category Pills + Sort */}
      <div className="flex flex-col gap-4 border-b border-border-pearl pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => {
            const active = category.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "border-plum-noir bg-plum-noir text-pure-white"
                    : "border-border-pearl bg-pure-white text-ink hover:border-plum-noir"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 border border-border-pearl px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ink hover:border-plum-noir lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-plum-noir" />
            <span>Filters</span>
          </button>

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="border border-border-pearl bg-pure-white px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink focus:border-plum-noir focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        {/* Sidebar Filters */}
        <aside
          className={`${
            mobileFiltersOpen ? "block" : "hidden"
          } lg:block space-y-7 border-b border-border-pearl pb-6 lg:border-b-0 lg:border-r lg:pr-7`}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
              Refine By
            </h2>
            <div className="flex items-center gap-2">
              {hasFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-muted hover:text-plum-noir"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-muted lg:hidden"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {collections.length > 0 ? (
            <div>
              <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
                Collection
              </h3>
              <ul className="space-y-2">
                {collections.map((col) => (
                  <li key={col.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setCollectionSlug(
                          collectionSlug === col.slug ? "" : col.slug
                        )
                      }
                      className={`text-left text-xs transition-colors ${
                        collectionSlug === col.slug
                          ? "font-semibold text-plum-noir underline underline-offset-4"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {col.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div>
            <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
              Diamond Shape
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SHAPES.map((s) => {
                const active = shape.toLowerCase() === s.toLowerCase();
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShape(active ? "" : s)}
                    className={`border px-2.5 py-1 text-[11px] transition-colors ${
                      active
                        ? "border-plum-noir bg-plum-noir text-pure-white"
                        : "border-border-pearl text-muted hover:border-plum-noir hover:text-ink"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {settingStyles.length > 0 ? (
            <div>
              <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
                Setting Style
              </h3>
              <ul className="space-y-2">
                {settingStyles.map((st) => (
                  <li key={st.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setSettingStyle(
                          settingStyle === st.slug ? "" : st.slug
                        )
                      }
                      className={`text-left text-xs transition-colors ${
                        settingStyle === st.slug
                          ? "font-semibold text-plum-noir underline underline-offset-4"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {st.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {karats.length > 0 ? (
            <div>
              <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
                Metal Purity
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {karats.map((k) => {
                  const active = karat.toLowerCase() === k.toLowerCase();
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKarat(active ? "" : k)}
                      className={`border px-2.5 py-1 text-[11px] transition-colors ${
                        active
                          ? "border-plum-noir bg-plum-noir text-pure-white"
                          : "border-border-pearl text-muted hover:border-plum-noir hover:text-ink"
                      }`}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </aside>

        {/* Product Grid */}
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.18em] text-muted">
            Showing {filtered.length}{" "}
            {filtered.length === 1 ? "piece" : "pieces"}
          </p>

          {filtered.length === 0 ? (
            <div className="border border-border-pearl bg-pearl px-6 py-20 text-center">
              <p className="font-serif text-3xl text-ink">
                No pieces match your selection
              </p>
              <p className="mt-2 text-sm text-muted">
                Try clearing one or more filters to explore our full collection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-plum-noir px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
