"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  RotateCcw,
  Check,
  Tag,
  ArrowRight,
  Compass,
  Ruler,
  LayoutGrid,
  Grid3x3,
  ChevronRight,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import type { CollectionView, ProductView } from "@/lib/catalog";
import { DIAMOND_SHAPE_CATALOG, SETTING_STYLE_CATALOG } from "@/lib/constants";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";
import { ProductCard } from "@/components/shop/ProductCard";

const CATEGORY_ORDER = [
  "All",
  "Rings",
  "Sets",
  "Earrings",
  "Necklaces",
  "Pendants",
  "Bracelets",
  "Bangles",
] as const;

const METAL_FINISH_OPTIONS = [
  { label: "All", swatch: null },
  { label: "White Gold", swatch: "#E5E7EB" },
  { label: "Yellow Gold", swatch: "#D8C292" },
  { label: "Rose Gold", swatch: "#D9A89B" },
  { label: "Platinum", swatch: "#D1D5DB" },
] as const;

const KARAT_OPTIONS = ["All", "14K", "18K", "10K", "Platinum"] as const;

const SORT_OPTIONS = [
  "Featured",
  "Price: Low to High",
  "Price: High to Low",
  "Highest Discount",
  "Newest",
] as const;

const CATEGORY_COPY: Record<string, { title: string; subtitle: string }> = {
  All: {
    title: "Fine Lab-Grown Diamond Jewelry",
    subtitle:
      "Ethically grown, IGI & GIA certified diamonds handcrafted in solid 14K, 18K recycled gold and 950 platinum.",
  },
  Rings: {
    title: "Engagement Rings & Fine Bands",
    subtitle:
      "Solitaires, hidden halos, and stackable diamond bands sized to your exact US & Canada fit.",
  },
  Earrings: {
    title: "Diamond Studs & Drops",
    subtitle:
      "Matched DEF-color lab-grown diamonds crafted for effortless everyday brilliance.",
  },
  Necklaces: {
    title: "Diamond Necklaces",
    subtitle:
      "Minimalist solitaire chains and signature silhouettes built to layer or shine solo.",
  },
  Pendants: {
    title: "Lab Diamond Pendants",
    subtitle:
      "Timeless solitaire and step-cut pendant drops on solid gold cable chains.",
  },
  Bracelets: {
    title: "Diamond Tennis Bracelets",
    subtitle:
      "Articulated four-prong settings designed for continuous light return and fluid drape.",
  },
  Bangles: {
    title: "Hinged Diamond Bangles",
    subtitle:
      "Sculpted comfort-fit oval bangles finished with French micro-pavé brilliance.",
  },
  Sets: {
    title: "Matched Bridal Ring Sets",
    subtitle:
      "Flush-fitting engagement rings and wedding bands designed in perfect harmony.",
  },
};

function FilterAccordion({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="py-5 border-b border-border-pearl">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="font-inter font-semibold text-[11px] tracking-[1.6px] uppercase text-ink group-hover:text-plum-noir transition-colors">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-muted transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

interface ShopCatalogClientProps {
  products: ProductView[];
  collections: CollectionView[];
}

export function ShopCatalogClient({
  products,
  collections,
}: ShopCatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { formatFromUsd, currency } = useCurrency();

  const categoryParam = searchParams.get("category");
  const metalParam = searchParams.get("metal");
  const karatParam = searchParams.get("karat");
  const collectionParam = searchParams.get("collection");
  const settingStyleParam = searchParams.get("setting_style");
  const shapeParam = searchParams.get("shape");

  const initialCategory = useMemo(() => {
    if (!categoryParam) return "All";
    return (
      CATEGORY_ORDER.find(
        (c) => c.toLowerCase() === categoryParam.toLowerCase()
      ) || categoryParam
    );
  }, [categoryParam]);

  const initialMetal = useMemo(() => {
    if (!metalParam) return "All";
    const norm = metalParam.toLowerCase().replace(/[-_]/g, " ");
    return (
      METAL_FINISH_OPTIONS.find((m) => m.label.toLowerCase() === norm)?.label ||
      "All"
    );
  }, [metalParam]);

  const initialKarat = useMemo(() => {
    if (!karatParam) return "All";
    return (
      KARAT_OPTIONS.find((k) => k.toLowerCase() === karatParam.toLowerCase()) ||
      "All"
    );
  }, [karatParam]);

  const initialStyle = useMemo(() => {
    if (!settingStyleParam) return "All";
    const found = SETTING_STYLE_CATALOG.find(
      (s) =>
        s.slug.toLowerCase() === settingStyleParam.toLowerCase() ||
        s.name.toLowerCase() === settingStyleParam.toLowerCase()
    );
    return found ? found.name : "All";
  }, [settingStyleParam]);

  const initialShape = useMemo(() => {
    if (!shapeParam) return "All";
    const found = DIAMOND_SHAPE_CATALOG.find(
      (s) =>
        s.slug.toLowerCase() === shapeParam.toLowerCase() ||
        s.name.toLowerCase() === shapeParam.toLowerCase()
    );
    return found ? found.name : "All";
  }, [shapeParam]);

  const initialCollectionId = useMemo(() => {
    if (!collectionParam) return null;
    return collections.find((c) => c.slug === collectionParam)?.id || null;
  }, [collectionParam, collections]);

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCollectionId, setSelectedCollectionId] = useState<
    string | null
  >(initialCollectionId);
  const [priceRange, setPriceRange] = useState(10000);
  const [selectedMetal, setSelectedMetal] = useState(initialMetal);
  const [selectedKarat, setSelectedKarat] = useState(initialKarat);
  const [selectedSettingStyle, setSelectedSettingStyle] =
    useState(initialStyle);
  const [selectedShape, setSelectedShape] = useState(initialShape);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState<(typeof SORT_OPTIONS)[number]>("Featured");
  const [gridDensity, setGridDensity] = useState<"3col" | "4col">("4col");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Sync URL navigation cleanly without synchronous effect cascades on mount
  const urlKey = searchParams.toString();
  const [syncedUrlKey, setSyncedUrlKey] = useState(urlKey);
  if (urlKey !== syncedUrlKey) {
    setSyncedUrlKey(urlKey);
    setSelectedCategory(initialCategory);
    setSelectedMetal(initialMetal);
    setSelectedKarat(initialKarat);
    setSelectedSettingStyle(initialStyle);
    setSelectedShape(initialShape);
    setSelectedCollectionId(initialCollectionId);
  }

  // Drawer body lock & Escape key support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFilterDrawerOpen) {
        setIsFilterDrawerOpen(false);
      }
    };
    if (isFilterDrawerOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isFilterDrawerOpen]);

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedCollectionId(null);
    setPriceRange(10000);
    setSelectedMetal("All");
    setSelectedKarat("All");
    setSelectedSettingStyle("All");
    setSelectedShape("All");
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSortBy("Featured");
    if (searchParams.toString()) {
      router.replace("/shop", { scroll: false });
    }
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      const cat = String(p.category || "").toLowerCase().trim();
      if (!cat) return;
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [products]);

  const availableCategories = useMemo(() => {
    const activeSet = new Set(
      products.map((p) => p.category?.toLowerCase()).filter(Boolean)
    );
    return CATEGORY_ORDER.filter(
      (cat) => cat === "All" || activeSet.has(cat.toLowerCase())
    );
  }, [products]);

  const availableSettingStyles = useMemo(() => {
    const activeSet = new Set(
      products.map((p) => p.settingStyle?.toLowerCase()).filter(Boolean)
    );
    return SETTING_STYLE_CATALOG.filter(
      (style) =>
        activeSet.has(style.name.toLowerCase()) ||
        activeSet.has(style.slug.toLowerCase())
    );
  }, [products]);

  const availableDiamondShapes = useMemo(() => {
    const shapeSet = new Set<string>();
    products.forEach((p) => {
      p.diamondPriceMatrix.forEach((row) => {
        if (row.shape) shapeSet.add(row.shape.toLowerCase().trim());
      });
    });
    return DIAMOND_SHAPE_CATALOG.filter((s) =>
      shapeSet.has(s.slug.toLowerCase())
    );
  }, [products]);

  const offerCount = useMemo(() => {
    return products.filter(
      (p) => p.comparePriceUsd !== null && p.comparePriceUsd > p.livePriceUsd
    ).length;
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products.map((p) => {
      const compareVal = p.comparePriceUsd || 0;
      const discountPct =
        compareVal > p.livePriceUsd && compareVal > 0
          ? Math.round(((compareVal - p.livePriceUsd) / compareVal) * 100)
          : 0;
      return { ...p, discountPct };
    });

    if (selectedCollectionId) {
      result = result.filter((p) =>
        p.collectionIds.includes(selectedCollectionId)
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedSettingStyle !== "All") {
      const targetStyle = SETTING_STYLE_CATALOG.find(
        (s) => s.name.toLowerCase() === selectedSettingStyle.toLowerCase()
      );
      result = result.filter((p) => {
        const val = String(p.settingStyle || "").toLowerCase();
        return (
          val === selectedSettingStyle.toLowerCase() ||
          (targetStyle && val === targetStyle.slug.toLowerCase())
        );
      });
    }

    if (selectedShape !== "All") {
      const target = selectedShape.toLowerCase();
      result = result.filter((p) =>
        p.diamondPriceMatrix.some(
          (r) => r.shape.toLowerCase().trim() === target
        )
      );
    }

    if (priceRange < 10000) {
      result = result.filter((p) => p.livePriceUsd <= priceRange);
    }

    if (selectedMetal !== "All") {
      const target = selectedMetal.toLowerCase();
      result = result.filter((p) => {
        const variantColors = p.colourVariants.map((v) =>
          v.name.toLowerCase()
        );
        const optionColors = p.colourOptions.map((c) => c.name.toLowerCase());
        const allKarats = [
          p.karat.toLowerCase(),
          ...p.availableKarats.map((k) => k.toLowerCase()),
        ];
        if (target === "platinum") {
          return (
            String(p.metalType || "").toLowerCase().includes("platinum") ||
            allKarats.some((k) => k.includes("platinum")) ||
            variantColors.some((c) => c.includes("platinum"))
          );
        }
        return (
          variantColors.some((c) => c.includes(target)) ||
          optionColors.some((c) => c.includes(target))
        );
      });
    }

    if (selectedKarat !== "All") {
      const targetKarat = selectedKarat.toLowerCase();
      result = result.filter(
        (p) =>
          p.karat.toLowerCase() === targetKarat ||
          p.availableKarats.some((k) => k.toLowerCase() === targetKarat)
      );
    }

    if (inStockOnly) {
      result = result.filter((p) => p.stockQuantity > 0);
    }

    if (onSaleOnly) {
      result = result.filter((p) => p.discountPct > 0);
    }

    if (sortBy === "Price: Low to High") {
      result.sort((a, b) => a.livePriceUsd - b.livePriceUsd);
    } else if (sortBy === "Price: High to Low") {
      result.sort((a, b) => b.livePriceUsd - a.livePriceUsd);
    } else if (sortBy === "Highest Discount") {
      result.sort((a, b) => b.discountPct - a.discountPct);
    } else if (sortBy === "Newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else {
      result.sort((a, b) => {
        const featDiff = (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
        if (featDiff !== 0) return featDiff;
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
    }

    return result;
  }, [
    products,
    selectedCategory,
    selectedCollectionId,
    priceRange,
    selectedMetal,
    selectedKarat,
    selectedSettingStyle,
    selectedShape,
    inStockOnly,
    onSaleOnly,
    sortBy,
  ]);

  const activeCollectionObj = useMemo(
    () => collections.find((c) => c.id === selectedCollectionId) || null,
    [collections, selectedCollectionId]
  );

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onClear: () => void }[] = [];
    if (selectedCategory !== "All") {
      chips.push({
        key: "category",
        label: selectedCategory,
        onClear: () => setSelectedCategory("All"),
      });
    }
    if (activeCollectionObj) {
      chips.push({
        key: "collection",
        label: activeCollectionObj.name,
        onClear: () => setSelectedCollectionId(null),
      });
    }
    if (selectedMetal !== "All") {
      chips.push({
        key: "metal",
        label: selectedMetal,
        onClear: () => setSelectedMetal("All"),
      });
    }
    if (selectedKarat !== "All") {
      chips.push({
        key: "karat",
        label: selectedKarat,
        onClear: () => setSelectedKarat("All"),
      });
    }
    if (selectedSettingStyle !== "All") {
      chips.push({
        key: "style",
        label: `${selectedSettingStyle} Setting`,
        onClear: () => setSelectedSettingStyle("All"),
      });
    }
    if (selectedShape !== "All") {
      chips.push({
        key: "shape",
        label: `${selectedShape} Cut`,
        onClear: () => setSelectedShape("All"),
      });
    }
    if (priceRange < 10000) {
      chips.push({
        key: "price",
        label: `Under ${formatFromUsd(priceRange)}`,
        onClear: () => setPriceRange(10000),
      });
    }
    if (inStockOnly) {
      chips.push({
        key: "stock",
        label: "Ready to Ship",
        onClear: () => setInStockOnly(false),
      });
    }
    if (onSaleOnly) {
      chips.push({
        key: "sale",
        label: "Seasonal Offers",
        onClear: () => setOnSaleOnly(false),
      });
    }
    return chips;
  }, [
    selectedCategory,
    activeCollectionObj,
    selectedMetal,
    selectedKarat,
    selectedSettingStyle,
    selectedShape,
    priceRange,
    inStockOnly,
    onSaleOnly,
    formatFromUsd,
  ]);

  const headerInfo = useMemo(() => {
    if (activeCollectionObj) {
      return {
        breadcrumb: activeCollectionObj.name,
        title: activeCollectionObj.name,
        subtitle:
          activeCollectionObj.description ||
          "Curated lab-grown diamond jewelry crafted in solid gold & platinum with complimentary insured shipping across the USA & Canada.",
      };
    }
    const catEntry = CATEGORY_COPY[selectedCategory];
    if (catEntry && selectedCategory !== "All") {
      return {
        breadcrumb: selectedCategory,
        title: catEntry.title,
        subtitle: catEntry.subtitle,
      };
    }
    return {
      breadcrumb: "All Jewelry",
      title: CATEGORY_COPY.All.title,
      subtitle: CATEGORY_COPY.All.subtitle,
    };
  }, [activeCollectionObj, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col bg-pure-white text-ink overflow-x-clip">
      {/* Full-Width Cool Pearl Masthead */}
      <section className="w-full bg-pearl border-b border-border-pearl px-4 sm:px-6 lg:px-8 py-8 sm:py-11">
        <div className="w-full">
          {/* Clean Truncating Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 text-[10.5px] sm:text-[11px] font-inter uppercase tracking-[1.4px] text-muted mb-5 overflow-hidden"
          >
            <Link
              href="/"
              className="shrink-0 whitespace-nowrap hover:text-plum-noir transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-plum-noir shrink-0" />
            <Link
              href="/shop"
              onClick={handleResetFilters}
              className="shrink-0 whitespace-nowrap hover:text-plum-noir transition-colors"
            >
              Fine Jewelry
            </Link>
            {headerInfo.breadcrumb !== "All Jewelry" && (
              <>
                <ChevronRight className="w-3 h-3 text-plum-noir shrink-0" />
                <span className="text-ink font-medium truncate min-w-0">
                  {headerInfo.breadcrumb}
                </span>
              </>
            )}
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2.5">
                <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
                The {BRAND_CONFIG.name} Collection
              </span>
              <h1 className="font-cormorant font-normal text-[36px] sm:text-[46px] lg:text-[52px] text-ink leading-[1.06] tracking-tight">
                {headerInfo.title}
              </h1>
              <p className="font-inter font-light text-[13.5px] sm:text-[15px] text-muted mt-2.5 leading-[1.65] max-w-2xl">
                {headerInfo.subtitle}
              </p>
            </div>

            {/* Live Atelier Snapshot Strip */}
            <div className="bg-pure-white border border-border-pearl p-4 sm:p-5 shrink-0">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 sm:gap-7">
                <div>
                  <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-muted">
                    Showing
                  </span>
                  <span className="font-cormorant text-[26px] text-ink leading-none mt-1 block">
                    {filteredProducts.length}{" "}
                    <span className="text-[16px] text-muted">
                      {filteredProducts.length === 1 ? "Piece" : "Pieces"}
                    </span>
                  </span>
                </div>

                <div
                  className="hidden sm:block w-[1px] h-9 bg-border-pearl"
                  aria-hidden="true"
                />

                <div>
                  <span className="block font-inter text-[10px] uppercase tracking-[1.4px] text-muted">
                    Certification
                  </span>
                  <span className="font-inter text-[12px] font-medium text-plum-noir mt-1 block">
                    IGI &amp; GIA Certified
                  </span>
                </div>

                <div
                  className="hidden sm:block w-[1px] h-9 bg-border-pearl"
                  aria-hidden="true"
                />

                <Link
                  href="/offers"
                  className="inline-flex items-center gap-2 bg-plum-noir hover:bg-velvet-noir text-pure-white px-4 py-2.5 font-inter text-[10.5px] uppercase tracking-[1.5px] transition-colors whitespace-nowrap"
                >
                  <Tag className="w-3.5 h-3.5 text-pure-white" />
                  <span>
                    Seasonal Offers{offerCount > 0 ? ` (${offerCount})` : ""}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Interactive Discovery & Filter Controls */}
      <section className="w-full bg-pure-white border-b border-border-pearl px-4 sm:px-6 lg:px-8 pt-5 pb-4">
        <div className="w-full space-y-4">
          {/* Row 1: Category Tabs with Live Counts */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {availableCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === "All"
                  ? categoryCounts.All || 0
                  : categoryCounts[cat.toLowerCase()] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 font-inter text-[11px] tracking-[1.4px] uppercase transition-colors border ${
                    isSelected
                      ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                      : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                  }`}
                >
                  <span>{cat === "All" ? "All Jewelry" : cat}</span>
                  <span
                    className={`text-[10px] ${
                      isSelected ? "text-pure-white/80" : "text-muted"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Interactive Inline Swatches, Diamond Cuts, Quick Toggles & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 px-3.5 sm:px-4 bg-pearl border border-border-pearl">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Deep Filter Drawer Button */}
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-plum-noir hover:bg-velvet-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.4px] uppercase transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-pure-white" />
                <span>All Filters</span>
                {activeChips.length > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-pure-white text-plum-noir text-[10px] font-semibold">
                    {activeChips.length}
                  </span>
                )}
              </button>

              {/* Inline One-Click Metal Swatches */}
              <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-border-pearl">
                <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-muted mr-1">
                  Metal:
                </span>
                {METAL_FINISH_OPTIONS.map((metal) => {
                  const active = selectedMetal === metal.label;
                  if (!metal.swatch) {
                    return (
                      <button
                        key={metal.label}
                        type="button"
                        onClick={() => setSelectedMetal("All")}
                        className={`px-2.5 py-1 font-inter text-[10px] uppercase tracking-wider border transition-colors ${
                          active
                            ? "bg-plum-noir text-pure-white border-plum-noir"
                            : "bg-pure-white text-muted border-border-pearl hover:border-plum-noir"
                        }`}
                      >
                        All
                      </button>
                    );
                  }
                  return (
                    <button
                      key={metal.label}
                      type="button"
                      onClick={() =>
                        setSelectedMetal((prev) =>
                          prev === metal.label ? "All" : metal.label
                        )
                      }
                      title={metal.label}
                      aria-label={`Filter by ${metal.label}`}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        active
                          ? "ring-2 ring-offset-2 ring-plum-noir"
                          : "ring-1 ring-ink/20 hover:ring-plum-noir"
                      }`}
                      style={{ backgroundColor: metal.swatch }}
                    />
                  );
                })}
              </div>

              {/* Inline Quick Diamond Cut Icons (lg+) */}
              {availableDiamondShapes.length > 0 && (
                <div className="hidden lg:flex items-center gap-1.5 pl-2 border-l border-border-pearl">
                  <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-muted mr-1">
                    Cut:
                  </span>
                  {availableDiamondShapes.slice(0, 6).map((shape) => {
                    const active = selectedShape === shape.name;
                    return (
                      <button
                        key={shape.slug}
                        type="button"
                        onClick={() =>
                          setSelectedShape((prev) =>
                            prev === shape.name ? "All" : shape.name
                          )
                        }
                        title={`${shape.name} Cut`}
                        aria-label={`Filter by ${shape.name} cut`}
                        className={`w-8 h-8 border flex items-center justify-center transition-colors ${
                          active
                            ? "bg-plum-noir border-plum-noir text-pure-white"
                            : "bg-pure-white border-border-pearl text-ink hover:border-plum-noir"
                        }`}
                      >
                        <StoneShapeIcon
                          shapeId={shape.slug}
                          className="w-5 h-5"
                          strokeWidth={active ? 1.15 : 0.85}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Quick Offers Only Toggle */}
              {offerCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnSaleOnly((prev) => !prev)}
                  className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 font-inter text-[10.5px] tracking-[1.2px] uppercase border transition-colors ${
                    onSaleOnly
                      ? "bg-plum-noir text-pure-white border-plum-noir"
                      : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                  }`}
                >
                  <Tag className="w-3 h-3" />
                  <span>Offers ({offerCount})</span>
                </button>
              )}

              {/* Ready to Ship Toggle */}
              <button
                type="button"
                onClick={() => setInStockOnly((prev) => !prev)}
                className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 font-inter text-[10.5px] tracking-[1.2px] uppercase border transition-colors ${
                  inStockOnly
                    ? "bg-plum-noir text-pure-white border-plum-noir"
                    : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    inStockOnly ? "bg-pure-white" : "bg-plum-noir"
                  }`}
                />
                <span>Ready to Ship</span>
              </button>
            </div>

            {/* Right: View Density Switch + Sort Dropdown */}
            <div className="flex items-center gap-2.5 sm:gap-3 ml-auto">
              <div
                className="hidden xl:inline-flex items-center border border-border-pearl bg-pure-white p-0.5"
                role="group"
                aria-label="Grid density"
              >
                <button
                  type="button"
                  onClick={() => setGridDensity("3col")}
                  title="3-Column Editorial View"
                  aria-label="3 columns"
                  className={`p-1.5 transition-colors ${
                    gridDensity === "3col"
                      ? "bg-plum-noir text-pure-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <Grid3x3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridDensity("4col")}
                  title="4-Column Gallery View"
                  aria-label="4 columns"
                  className={`p-1.5 transition-colors ${
                    gridDensity === "4col"
                      ? "bg-plum-noir text-pure-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="relative">
                <label htmlFor="shop-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as (typeof SORT_OPTIONS)[number])
                  }
                  className="bg-pure-white border border-border-pearl hover:border-plum-noir text-ink pl-3 pr-8 py-2 text-[11px] font-inter font-medium tracking-[1px] uppercase focus:outline-none focus:border-plum-noir appearance-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      Sort: {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-muted pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Active Removable Filter Chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-pearl border border-plum-noir/40 text-ink font-inter text-[11px] hover:bg-plum-noir hover:text-pure-white transition-colors"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-1 font-inter text-[10.5px] uppercase tracking-wider text-plum-noir hover:text-velvet-noir transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Full-Width Product Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12 flex-grow">
        {filteredProducts.length > 0 ? (
          <div
            className={`grid grid-cols-2 md:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 ${
              gridDensity === "3col" ? "xl:grid-cols-3" : "xl:grid-cols-4"
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6 bg-pearl border border-border-pearl">
            <div className="w-12 h-12 bg-plum-noir text-pure-white flex items-center justify-center mb-5">
              <RotateCcw className="w-5 h-5 stroke-[1.5]" />
            </div>
            <h2 className="font-cormorant font-normal text-[30px] sm:text-[34px] text-ink mb-2">
              No Matching Pieces Found
            </h2>
            <p className="font-inter font-light text-[14px] text-muted max-w-md mb-7 leading-relaxed">
              No lab-grown diamond designs matched every active filter. Clear
              your filters to view the full collection, or customize your own
              silhouette.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-7 py-3.5 bg-plum-noir text-pure-white font-inter font-medium text-[11px] tracking-[2px] uppercase hover:bg-velvet-noir transition-colors"
              >
                Reset All Filters
              </button>
              <Link
                href="/custom-order"
                className="px-7 py-3.5 bg-pure-white border border-plum-noir text-plum-noir font-inter font-medium text-[11px] tracking-[2px] uppercase hover:bg-plum-noir hover:text-pure-white transition-colors"
              >
                Request Custom Design
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Full-Width Velvet Noir Bespoke Concierge Band */}
      <section className="w-full bg-velvet-noir text-pure-white border-t border-pure-white/25 py-14 px-4 sm:px-6 lg:px-8">
        <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-plum-noir border border-pure-white/30 px-3 py-1 mb-3">
              <Compass className="w-3.5 h-3.5 text-pure-white" />
              <span className="font-inter text-[10px] uppercase tracking-[1.8px] text-pure-white">
                Bespoke Atelier &amp; Sizing Support
              </span>
            </div>
            <h2 className="font-cormorant text-[32px] sm:text-[40px] leading-tight font-normal text-pure-white">
              Searching for a specific carat size or custom setting?
            </h2>
            <p className="font-inter font-light text-[14px] text-pearl/75 leading-[1.7] mt-2">
              Our studio team crafts bespoke engagement rings, upgraded center
              stones, and custom 14K, 18K, or Platinum silhouettes directly to
              your specifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/custom-order"
              className="inline-flex items-center gap-2 bg-pure-white hover:bg-pearl text-plum-noir px-7 py-4 font-inter font-medium text-[11px] uppercase tracking-[1.8px] transition-colors"
            >
              <span>Start Custom Request</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/size-guide"
              className="inline-flex items-center gap-2 border border-pure-white/30 hover:border-pure-white text-pure-white px-6 py-4 font-inter font-medium text-[11px] uppercase tracking-[1.8px] transition-colors"
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>US &amp; CA Size Guide</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Slide-Out Refinement Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setIsFilterDrawerOpen(false)}
            className="fixed inset-0 bg-velvet-noir/55 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          <aside
            className="relative z-10 w-[88vw] max-w-[400px] h-dvh bg-pure-white border-r border-border-pearl shadow-2xl flex flex-col justify-between"
            aria-label="Filter jewelry"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-border-pearl flex items-center justify-between bg-pearl">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-plum-noir" />
                <h2 className="font-cormorant text-[26px] text-ink font-normal">
                  Refine Selection
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-1.5 text-muted hover:text-ink transition-colors"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Filters */}
            <div className="flex-1 overflow-y-auto px-6 custom-scrollbar">
              {/* Quick Toggles */}
              <div className="py-5 border-b border-border-pearl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-ink block">
                      Ready to Ship Only
                    </span>
                    <span className="font-inter text-[11px] text-muted">
                      Hide out-of-stock pieces
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={inStockOnly}
                    onClick={() => setInStockOnly((prev) => !prev)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                      inStockOnly ? "bg-plum-noir" : "bg-border-pearl"
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-pure-white shadow transition-transform ${
                        inStockOnly ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {offerCount > 0 && (
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-ink block">
                        Seasonal Offers Only
                      </span>
                      <span className="font-inter text-[11px] text-muted">
                        Show pieces with archive markdowns
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={onSaleOnly}
                      onClick={() => setOnSaleOnly((prev) => !prev)}
                      className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                        onSaleOnly ? "bg-plum-noir" : "bg-border-pearl"
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-pure-white shadow transition-transform ${
                          onSaleOnly ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                )}
              </div>

              {/* Categories */}
              <FilterAccordion title="Category">
                <div className="flex flex-wrap gap-2">
                  {availableCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        selectedCategory === cat
                          ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                          : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </FilterAccordion>

              {/* Collections */}
              {collections.length > 0 && (
                <FilterAccordion title="Curated Collection">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCollectionId(null)}
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        !selectedCollectionId
                          ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                          : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                      }`}
                    >
                      All
                    </button>
                    {collections.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setSelectedCollectionId(col.id)}
                        className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                          selectedCollectionId === col.id
                            ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                            : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                        }`}
                      >
                        {col.name}
                      </button>
                    ))}
                  </div>
                </FilterAccordion>
              )}

              {/* Metal Finish */}
              <FilterAccordion title="Metal Finish">
                <div className="flex flex-wrap gap-2">
                  {METAL_FINISH_OPTIONS.map((metal) => {
                    const active = selectedMetal === metal.label;
                    return (
                      <button
                        key={metal.label}
                        type="button"
                        onClick={() => setSelectedMetal(metal.label)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                          active
                            ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                            : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                        }`}
                      >
                        {metal.swatch && (
                          <span
                            className="w-3 h-3 rounded-full border border-ink/15"
                            style={{ backgroundColor: metal.swatch }}
                          />
                        )}
                        <span>{metal.label}</span>
                      </button>
                    );
                  })}
                </div>
              </FilterAccordion>

              {/* Karat / Purity */}
              <FilterAccordion title="Metal Purity" defaultOpen={false}>
                <div className="flex flex-wrap gap-2">
                  {KARAT_OPTIONS.map((krt) => (
                    <button
                      key={krt}
                      type="button"
                      onClick={() => setSelectedKarat(krt)}
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        selectedKarat === krt
                          ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                          : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                      }`}
                    >
                      {krt}
                    </button>
                  ))}
                </div>
              </FilterAccordion>

              {/* Price Budget */}
              <FilterAccordion title={`Max Budget (${currency})`}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-inter text-[12px] text-muted">
                      Up to
                    </span>
                    <span className="font-inter font-semibold text-[14px] text-plum-noir">
                      {priceRange >= 10000
                        ? `${formatFromUsd(10000)}+`
                        : formatFromUsd(priceRange)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="300"
                    max="10000"
                    step="100"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-plum-noir bg-pearl h-1.5 rounded-lg cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[1000, 2000, 3000, 10000].map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setPriceRange(val)}
                        className={`px-2.5 py-1 text-[10.5px] font-inter border transition-colors ${
                          priceRange === val
                            ? "bg-plum-noir border-plum-noir text-pure-white font-medium"
                            : "bg-pure-white border-border-pearl text-muted hover:border-plum-noir"
                        }`}
                      >
                        {val === 10000
                          ? "All Budgets"
                          : `Under ${formatFromUsd(val)}`}
                      </button>
                    ))}
                  </div>
                </div>
              </FilterAccordion>

              {/* Diamond Shape */}
              {availableDiamondShapes.length > 0 && (
                <FilterAccordion title="Diamond Cut">
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedShape("All")}
                      className={`h-14 border flex flex-col items-center justify-center font-inter text-[10px] uppercase tracking-wider transition-colors ${
                        selectedShape === "All"
                          ? "border-plum-noir bg-plum-noir text-pure-white font-semibold"
                          : "border-border-pearl bg-pure-white text-muted hover:border-plum-noir"
                      }`}
                    >
                      All Cuts
                    </button>
                    {availableDiamondShapes.map((shape) => {
                      const active = selectedShape === shape.name;
                      return (
                        <button
                          key={shape.slug}
                          type="button"
                          onClick={() => setSelectedShape(shape.name)}
                          className={`h-14 border flex flex-col items-center justify-center gap-0.5 transition-colors ${
                            active
                              ? "border-plum-noir bg-plum-noir text-pure-white"
                              : "border-border-pearl bg-pure-white text-ink hover:border-plum-noir"
                          }`}
                        >
                          <StoneShapeIcon
                            shapeId={shape.slug}
                            className="w-6 h-6"
                            strokeWidth={active ? 1.15 : 0.85}
                          />
                          <span className="font-inter text-[9.5px] tracking-wide">
                            {shape.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </FilterAccordion>
              )}

              {/* Setting Style */}
              {availableSettingStyles.length > 0 && (
                <FilterAccordion title="Setting Style" defaultOpen={false}>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSettingStyle("All")}
                      className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                        selectedSettingStyle === "All"
                          ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                          : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                      }`}
                    >
                      All
                    </button>
                    {availableSettingStyles.map((style) => (
                      <button
                        key={style.slug}
                        type="button"
                        onClick={() => setSelectedSettingStyle(style.name)}
                        className={`px-3.5 py-2 text-[11px] tracking-wider uppercase font-inter border transition-colors ${
                          selectedSettingStyle === style.name
                            ? "bg-plum-noir text-pure-white border-plum-noir font-medium"
                            : "bg-pure-white text-ink border-border-pearl hover:border-plum-noir"
                        }`}
                      >
                        {style.name}
                      </button>
                    ))}
                  </div>
                </FilterAccordion>
              )}
            </div>

            {/* Sticky Bottom Drawer Actions */}
            <div className="p-5 border-t border-border-pearl bg-pearl flex gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-2/5 h-11 bg-pure-white border border-plum-noir/35 text-ink font-inter font-medium text-[11px] tracking-[1.6px] uppercase hover:border-plum-noir transition-colors"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-3/5 h-11 bg-plum-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.6px] uppercase flex items-center justify-center gap-1.5 hover:bg-velvet-noir transition-colors"
              >
                <Check className="w-3.5 h-3.5 text-pure-white" />
                <span>View {filteredProducts.length} Pieces</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
