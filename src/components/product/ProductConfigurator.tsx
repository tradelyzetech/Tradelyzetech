"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  ChevronRight,
  Gem,
  Heart,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import type { ProductView } from "@/lib/catalog";
import {
  calculateDynamicPrice,
  getDefaultProductVariant,
  type PricingConfigValues,
} from "@/lib/pricing";
import { computeManufacturingSku } from "@/lib/sku";
import { BRAND_CONFIG } from "@/config/brand";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/lib/wishlist";
import { StoneShapeIcon } from "@/components/ui/StoneShapeIcons";
import { ProductGallery } from "./ProductGallery";

const US_CA_SIZE_CHART_ROWS = [
  { size: "4", diameter: "14.9 mm", circ: "46.8 mm" },
  { size: "4.5", diameter: "15.3 mm", circ: "48.0 mm" },
  { size: "5", diameter: "15.7 mm", circ: "49.3 mm" },
  { size: "5.5", diameter: "16.1 mm", circ: "50.6 mm" },
  { size: "6", diameter: "16.5 mm", circ: "51.9 mm" },
  { size: "6.5", diameter: "16.9 mm", circ: "53.1 mm" },
  { size: "7", diameter: "17.3 mm", circ: "54.4 mm" },
  { size: "7.5", diameter: "17.7 mm", circ: "55.7 mm" },
  { size: "8", diameter: "18.1 mm", circ: "57.0 mm" },
  { size: "8.5", diameter: "18.5 mm", circ: "58.3 mm" },
  { size: "9", diameter: "19.0 mm", circ: "59.5 mm" },
  { size: "10", diameter: "19.8 mm", circ: "62.1 mm" },
] as const;

const INCLUDED_DOSSIER_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Official IGI / GIA Certificate",
    note: "Independent grading dossier matching the laser inscription on your diamond girdle.",
  },
  {
    icon: PackageCheck,
    title: "Velvet Presentation Ring Box",
    note: "Hand-finished collector box and travel suede pouch prepared for gifting.",
  },
  {
    icon: Truck,
    title: "Insured Express US & CA Delivery",
    note: "Complimentary full-value transit coverage with mandatory adult signature.",
  },
  {
    icon: Award,
    title: "Lifetime Atelier Care",
    note: "Complimentary prong inspection, ultrasonic cleaning, and structural warranty.",
  },
] as const;

interface ProductConfiguratorProps {
  product: ProductView;
  pricingConfig: PricingConfigValues;
  reviewCount: number;
  reviewAverage: number;
}

interface DeliveryEstimate {
  serviceable: boolean;
  country?: "US" | "CA";
  postalCode?: string;
  courier?: string;
  estimatedRange?: string;
  message?: string;
}

export function ProductConfigurator({
  product,
  pricingConfig,
  reviewCount,
  reviewAverage,
}: ProductConfiguratorProps) {
  const router = useRouter();
  const { currency, formatFromUsd } = useCurrency();
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const initialVariant = useMemo(
    () => getDefaultProductVariant(product),
    [product]
  );

  const shapeOptions = useMemo(() => {
    const unique = new Set(
      product.diamondPriceMatrix
        .map((r) => r.shape)
        .filter((s) => Boolean(s && s.trim()))
    );
    return Array.from(unique);
  }, [product.diamondPriceMatrix]);

  const [selectedKarat, setSelectedKarat] = useState(
    initialVariant.karat || product.karat
  );
  const [selectedColour, setSelectedColour] = useState(
    product.colourOptions[0]?.name || ""
  );
  const [selectedSize, setSelectedSize] = useState(
    initialVariant.size || ""
  );
  const [selectedShape, setSelectedShape] = useState(
    initialVariant.shape || ""
  );
  const [selectedCarat, setSelectedCarat] = useState(
    initialVariant.carat || ""
  );
  const [quantity, setQuantity] = useState(1);

  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState<
    "specifications" | "shipping" | "return"
  >("specifications");

  // Engraving popover state
  const [hasEngraving, setHasEngraving] = useState(false);
  const [isEngravingOpen, setIsEngravingOpen] = useState(false);
  const [engravingFont, setEngravingFont] = useState("Garamond");
  const [engravingText, setEngravingText] = useState("");
  const [confirmedEngraving, setConfirmedEngraving] = useState(false);

  const [justAdded, setJustAdded] = useState(false);

  // Delivery estimator (US ZIP / Canada Postal Code)
  const [postalCode, setPostalCode] = useState("");
  const [deliveryChecking, setDeliveryChecking] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<DeliveryEstimate | null>(
    null
  );

  const sizeDropdownRef = useRef<HTMLDivElement | null>(null);
  const engravingDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSizeOpen(false);
      }
      if (
        engravingDropdownRef.current &&
        !engravingDropdownRef.current.contains(event.target as Node)
      ) {
        setIsEngravingOpen(false);
        if (!confirmedEngraving) {
          setEngravingText("");
          setEngravingFont("Garamond");
          setHasEngraving(false);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [confirmedEngraving]);

  const caratOptions = useMemo(() => {
    if (selectedShape && product.diamondPriceMatrix.length > 0) {
      const forShape = product.diamondPriceMatrix
        .filter(
          (r) =>
            r.shape.trim().toLowerCase() === selectedShape.trim().toLowerCase()
        )
        .map((r) => r.carat);
      if (forShape.length > 0) {
        return Array.from(new Set(forShape));
      }
    }
    if (product.diamondWeightVariants.length > 0) {
      return product.diamondWeightVariants;
    }
    return Array.from(new Set(product.diamondPriceMatrix.map((r) => r.carat)));
  }, [
    selectedShape,
    product.diamondWeightVariants,
    product.diamondPriceMatrix,
  ]);

  const handleSelectShape = (shape: string) => {
    setSelectedShape(shape);
    const forShape = product.diamondPriceMatrix
      .filter(
        (r) => r.shape.trim().toLowerCase() === shape.trim().toLowerCase()
      )
      .map((r) => r.carat);
    if (forShape.length > 0 && !forShape.includes(selectedCarat)) {
      setSelectedCarat(forShape[0]);
    }
  };

  const livePrice = useMemo(
    () =>
      calculateDynamicPrice(
        {
          priceUsd: product.priceUsd,
          comparePriceUsd: product.comparePriceUsd,
          karat: product.karat,
          netGoldWeight: product.netGoldWeight,
          diamondNetAmount: product.diamondNetAmount,
          makingNetAmount: product.makingNetAmount,
          otherNetAmount: product.otherNetAmount,
          taxPercentage: product.taxPercentage,
          sizeWeightVariants: product.sizeWeightVariants,
          diamondPriceMatrix: product.diamondPriceMatrix,
        },
        pricingConfig,
        {
          karat: selectedKarat,
          size: selectedSize || null,
          shape: selectedShape || null,
          carat: selectedCarat || null,
        }
      ),
    [
      product,
      pricingConfig,
      selectedKarat,
      selectedSize,
      selectedShape,
      selectedCarat,
    ]
  );

  const activeSku = useMemo(
    () =>
      computeManufacturingSku({
        baseSku: product.sku,
        karat: selectedKarat,
        colour: selectedColour,
        shape: selectedShape,
        carat: selectedCarat,
        size: selectedSize,
      }),
    [
      product.sku,
      selectedKarat,
      selectedColour,
      selectedShape,
      selectedCarat,
      selectedSize,
    ]
  );

  const activeVariant = product.colourVariants.find(
    (v) => v.name.toLowerCase() === selectedColour.toLowerCase()
  );
  const galleryImages = activeVariant?.images?.length
    ? activeVariant.images
    : product.images;
  const galleryVideo = activeVariant?.videoUrl ?? product.videoUrl;

  const isOnSale =
    livePrice.comparePriceUsd !== null &&
    livePrice.comparePriceUsd > livePrice.priceUsd;
  const savingsUsd = isOnSale
    ? livePrice.comparePriceUsd! - livePrice.priceUsd
    : 0;
  const discountPercent = isOnSale
    ? Math.round((savingsUsd / livePrice.comparePriceUsd!) * 100)
    : 0;
  const monthlyEstimateUsd = Math.max(15, Math.ceil(livePrice.priceUsd / 12));

  const isOutOfStock = product.stockQuantity <= 0;
  const isLowStock = product.stockQuantity >= 1 && product.stockQuantity <= 5;
  const wishlisted = isWishlisted(product.id);

  const sortedKarats = useMemo(
    () =>
      [...product.availableKarats].sort(
        (a, b) =>
          (parseInt(a.replace(/\D/g, ""), 10) || 0) -
          (parseInt(b.replace(/\D/g, ""), 10) || 0)
      ),
    [product.availableKarats]
  );

  const handleAddToBag = (redirectToCheckout = false) => {
    if (isOutOfStock) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      sku: activeSku,
      imageUrl: galleryImages[0] || null,
      unitPriceUsd: livePrice.priceUsd,
      selectedSize: selectedSize || null,
      selectedColour: selectedColour || null,
      selectedKarat: selectedKarat || null,
      selectedShape: selectedShape || null,
      selectedDiamondWeight: selectedCarat || null,
      engravingText: hasEngraving && engravingText.trim()
        ? engravingText.trim()
        : null,
      engravingFont:
        hasEngraving && engravingText.trim() ? engravingFont : null,
      quantity,
    });

    if (redirectToCheckout) {
      router.push("/checkout");
      return;
    }

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  const handleCheckDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!postalCode.trim()) return;
    setDeliveryChecking(true);
    setDeliveryResult(null);
    try {
      const res = await fetch(
        `/api/estimate-delivery?code=${encodeURIComponent(postalCode.trim())}`
      );
      const data = await res.json();
      setDeliveryResult(data);
    } catch {
      setDeliveryResult({
        serviceable: false,
        message: "Unable to check delivery date right now.",
      });
    } finally {
      setDeliveryChecking(false);
    }
  };

  const whatsAppLink = buildProductWhatsAppUrl({
    name: product.name,
    sku: activeSku,
    url: `${BRAND_CONFIG.siteUrl}/shop/${product.slug}`,
  });

  const estMetalTotalGrams =
    livePrice.netGoldWeight > 0
      ? Number(
          (
            ((selectedCarat ? parseFloat(selectedCarat) || 0 : 0) +
              (product.otherDiamondWeight || 0)) *
              0.2 +
            livePrice.netGoldWeight
          ).toFixed(2)
        )
      : product.weightGrams;

  return (
    <>
      {/* Full-Width Fluid Breadcrumb Ribbon */}
      <div className="bg-pearl border-b border-border-pearl overflow-hidden">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 sm:flex-initial font-inter text-[10.5px] sm:text-[11px] text-muted tracking-[1px] sm:tracking-[1.3px] uppercase overflow-hidden"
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
              className="shrink-0 whitespace-nowrap hover:text-plum-noir transition-colors"
            >
              Fine Jewelry
            </Link>
            <ChevronRight className="w-3 h-3 text-plum-noir shrink-0" />
            <Link
              href={`/shop?category=${product.category.toLowerCase()}`}
              className="shrink-0 whitespace-nowrap hover:text-plum-noir transition-colors"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3 text-plum-noir shrink-0" />
            <span className="text-ink font-medium truncate min-w-0 flex-1 sm:flex-initial sm:max-w-md">
              {product.name}
            </span>
          </nav>

          <span className="hidden sm:inline shrink-0 font-inter text-[10.5px] uppercase tracking-[1.4px] text-muted">
            Reference SKU: {activeSku}
          </span>
        </div>
      </div>

      {/* Full-Width Product Stage (7-col Sticky Vertical-Rail Gallery + 5-col Configurator) */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* LEFT COLUMN (7 cols): Sticky Vertical-Rail Boutique Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 min-w-0">
            <ProductGallery
              name={product.name}
              category={product.category}
              images={galleryImages}
              videoUrl={galleryVideo}
              discountPercent={discountPercent}
            />

            {/* Trust Concierge Trio Beneath Gallery */}
            <div className="hidden lg:grid grid-cols-3 gap-3 mt-5">
              <div className="bg-pearl border border-border-pearl px-4 py-3.5 flex items-center gap-3">
                <Truck className="w-4 h-4 text-plum-noir shrink-0 stroke-[1.6]" />
                <div>
                  <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1px] text-ink">
                    Free US &amp; CA Delivery
                  </p>
                  <p className="font-inter font-light text-[11px] text-muted">
                    Insured &amp; tracked
                  </p>
                </div>
              </div>
              <div className="bg-pearl border border-border-pearl px-4 py-3.5 flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-plum-noir shrink-0 stroke-[1.6]" />
                <div>
                  <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1px] text-ink">
                    IGI &amp; GIA Certified
                  </p>
                  <p className="font-inter font-light text-[11px] text-muted">
                    Laser girdle inscribed
                  </p>
                </div>
              </div>
              <div className="bg-pearl border border-border-pearl px-4 py-3.5 flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-plum-noir shrink-0 stroke-[1.6]" />
                <div>
                  <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1px] text-ink">
                    30-Day Returns
                  </p>
                  <p className="font-inter font-light text-[11px] text-muted">
                    Lifetime warranty
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Imperial Plum Noir Configurator */}
          <div className="lg:col-span-5 flex flex-col min-w-0">
            {/* Category & Review Score Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
              <span className="inline-flex items-center gap-2 text-plum-noir font-inter font-medium text-[11px] tracking-[2.2px] uppercase">
                <span className="w-4 h-[1px] bg-plum-noir" aria-hidden="true" />
                {product.category}
              </span>

              {reviewCount > 0 && (
                <a
                  href="#reviews-section"
                  className="inline-flex items-center gap-1.5 bg-pearl border border-border-pearl hover:border-plum-noir px-3 py-1 font-inter text-[11px] text-ink transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-plum-noir" />
                  <span className="font-semibold">
                    {reviewAverage.toFixed(1)}
                  </span>
                  <span className="text-muted">
                    ({reviewCount} Review{reviewCount !== 1 ? "s" : ""})
                  </span>
                </a>
              )}
            </div>

            {/* Product Title */}
            <h1 className="font-cormorant text-[34px] sm:text-[40px] xl:text-[44px] text-ink font-normal leading-[1.08] mb-3.5">
              {product.name}
            </h1>

            {/* Certified Plum Noir Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-plum-noir border border-pure-white/30 mb-5 self-start">
              <Gem className="w-3.5 h-3.5 text-pure-white" />
              <span className="font-inter text-[10px] font-medium uppercase tracking-[1.6px] text-pure-white">
                IGI &amp; GIA Certified &bull; DEF Color / VS+ Clarity
              </span>
            </div>

            {/* Price & Monthly Estimate Panel */}
            <div className="pb-5 border-b border-border-pearl">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-inter font-semibold text-3xl text-ink">
                  {formatFromUsd(livePrice.priceUsd)}
                </span>
                {isOnSale && (
                  <>
                    <span className="font-inter text-[16px] text-muted line-through">
                      {formatFromUsd(livePrice.comparePriceUsd!)}
                    </span>
                    <span className="bg-pearl border border-border-pearl text-plum-noir font-inter font-semibold text-[10.5px] uppercase tracking-[1.2px] px-2.5 py-1">
                      Save {formatFromUsd(savingsUsd)}
                    </span>
                  </>
                )}
                <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-muted">
                  {currency}
                </span>
              </div>

              {livePrice.priceUsd > 0 && (
                <p className="font-inter text-[12px] text-muted mt-1.5">
                  or starting at{" "}
                  <strong className="text-ink">
                    {formatFromUsd(monthlyEstimateUsd)}/mo
                  </strong>{" "}
                  at 0% APR
                </p>
              )}

              {/* Collapsible Metal & Diamond Breakdown (Step 1 Parity) */}
              {livePrice.hasLivePrice && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setIsBreakdownOpen((prev) => !prev)}
                    className="flex items-center justify-between w-full text-[11px] font-inter uppercase tracking-[1.4px] text-plum-noir hover:text-velvet-noir transition-colors py-1 focus:outline-none"
                  >
                    <span>
                      View Transparent Metal &amp; Diamond Breakdown
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isBreakdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isBreakdownOpen && (
                    <div className="mt-2.5 border border-border-pearl bg-pearl p-4 text-[12px] font-inter text-ink space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-muted">
                          Precious Metal ({livePrice.netGoldWeight.toFixed(2)}g
                          &times; {selectedKarat}{" "}
                          {formatFromUsd(livePrice.karatRateUsd, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                          /g)
                        </span>
                        <span className="font-medium shrink-0">
                          {formatFromUsd(livePrice.goldAmountUsd)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted">Lab-Grown Diamond</span>
                        <span className="font-medium">
                          {formatFromUsd(livePrice.diamondAmountUsd)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted">
                          Master Setting &amp; Craftsmanship
                        </span>
                        <span className="font-medium">
                          {formatFromUsd(livePrice.makingAmountUsd)}
                        </span>
                      </div>
                      {livePrice.otherAmountUsd > 0 && (
                        <div className="flex justify-between items-center">
                          <span className="text-muted">Additional Details</span>
                          <span className="font-medium">
                            {formatFromUsd(livePrice.otherAmountUsd)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between items-center pt-2 border-t border-border-pearl">
                        <span className="font-medium">Subtotal</span>
                        <span className="font-medium">
                          {formatFromUsd(livePrice.subtotalUsd)}
                        </span>
                      </div>
                      {livePrice.taxPercentage > 0 && (
                        <div className="flex justify-between items-center">
                          <span className="text-muted">
                            Tax ({livePrice.taxPercentage}%)
                          </span>
                          <span className="font-medium">
                            {formatFromUsd(livePrice.taxAmountUsd)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between items-center font-semibold text-[13px] pt-2 border-t border-border-pearl text-plum-noir">
                        <span>Total Price ({currency})</span>
                        <span>{formatFromUsd(livePrice.priceUsd)}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Stock Alert */}
            {isOutOfStock ? (
              <div className="mt-4 px-3.5 py-2 bg-pearl border border-plum-noir/40 font-inter font-medium text-[12px] text-plum-noir">
                Currently Out of Stock
              </div>
            ) : isLowStock ? (
              <div className="mt-4 px-3.5 py-2 bg-pearl border border-plum-noir/30 font-inter font-medium text-[12px] text-plum-noir">
                Only {product.stockQuantity} left ready to ship &mdash; order
                soon
              </div>
            ) : null}

            {/* Product Editorial Description */}
            <p className="text-muted font-inter font-light text-[14px] leading-[1.72] my-5">
              {product.description ||
                "Crafted to order in solid recycled precious metal, this design showcases precision-cut IGI & GIA certified lab-grown diamonds engineered for lasting daily radiance."}
            </p>

            {/* Framed Step-by-Step Configurator */}
            <div className="bg-pearl border border-border-pearl p-4 sm:p-5 space-y-5 mb-6">
              {/* 1. Metal Color + Purity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {product.colourOptions.length > 0 && (
                  <div>
                    <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink mb-2.5 block">
                      1. Metal Finish:{" "}
                      <span className="text-plum-noir">{selectedColour}</span>
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {product.colourOptions.map((opt) => (
                        <button
                          key={opt.name}
                          type="button"
                          onClick={() => setSelectedColour(opt.name)}
                          aria-label={`Select ${opt.name}`}
                          title={opt.name}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                            selectedColour === opt.name
                              ? "ring-2 ring-offset-2 ring-plum-noir"
                              : "ring-1 ring-offset-1 ring-transparent hover:ring-plum-noir/50"
                          }`}
                        >
                          <span
                            className="w-full h-full rounded-full border border-ink/15"
                            style={{ backgroundColor: opt.hex || "#E5E7EB" }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink mb-2.5 block">
                    Metal Purity:{" "}
                    <span className="text-plum-noir">{selectedKarat}</span>
                  </span>
                  {sortedKarats.length > 1 ? (
                    <div className="flex flex-wrap gap-2">
                      {sortedKarats.map((krt) => (
                        <button
                          key={krt}
                          type="button"
                          onClick={() => setSelectedKarat(krt)}
                          className={`px-3.5 py-2 font-inter text-[11px] font-semibold tracking-wider uppercase border transition-colors ${
                            selectedKarat === krt
                              ? "bg-plum-noir border-plum-noir text-pure-white"
                              : "bg-pure-white border-border-pearl text-ink hover:border-plum-noir"
                          }`}
                        >
                          {krt}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="inline-block px-3.5 py-2 border border-border-pearl bg-pure-white font-inter text-[11px] font-medium uppercase tracking-wider text-ink">
                      {product.karat} Solid Gold
                    </div>
                  )}
                </div>
              </div>

              {/* 2. Diamond Shape + Carat Weight */}
              {(shapeOptions.length > 0 || caratOptions.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-border-pearl">
                  {shapeOptions.length > 0 && (
                    <div>
                      <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink mb-2.5 block">
                        2. Diamond Cut:{" "}
                        <span className="text-plum-noir capitalize">
                          {selectedShape}
                        </span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {shapeOptions.map((shape) => {
                          const active = selectedShape === shape;
                          return (
                            <button
                              key={shape}
                              type="button"
                              onClick={() => handleSelectShape(shape)}
                              title={shape}
                              aria-label={`Select ${shape} diamond cut`}
                              className={`w-10 h-10 border flex items-center justify-center transition-colors ${
                                active
                                  ? "border-plum-noir bg-plum-noir text-pure-white"
                                  : "border-border-pearl bg-pure-white text-ink hover:border-plum-noir"
                              }`}
                            >
                              <StoneShapeIcon
                                shapeId={shape}
                                className="w-6 h-6"
                                strokeWidth={active ? 1.15 : 0.85}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {caratOptions.length > 0 && (
                    <div>
                      <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink mb-2.5 block">
                        Diamond Carat:{" "}
                        <span className="text-plum-noir">{selectedCarat}</span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {caratOptions.map((carat) => (
                          <button
                            key={carat}
                            type="button"
                            onClick={() => setSelectedCarat(carat)}
                            className={`min-w-[46px] h-9 px-3 flex items-center justify-center font-inter text-[11px] font-medium border transition-colors ${
                              selectedCarat === carat
                                ? "bg-plum-noir border-plum-noir text-pure-white"
                                : "bg-pure-white border-border-pearl text-ink hover:border-plum-noir"
                            }`}
                          >
                            {carat}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 3. US / CA Size Dropdown + Complimentary Engraving Popover */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-border-pearl">
                {product.sizeOptions.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink">
                        3. Size / Fit
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsSizeGuideOpen(true)}
                        className="inline-flex items-center gap-1 font-inter text-[10.5px] text-plum-noir hover:text-velvet-noir underline underline-offset-2 uppercase tracking-wider"
                      >
                        <Ruler className="w-3.5 h-3.5" />
                        <span>Find My Size</span>
                      </button>
                    </div>
                    <div
                      ref={sizeDropdownRef}
                      className="px-3.5 py-2.5 border border-border-pearl bg-pure-white relative"
                    >
                      <button
                        type="button"
                        onClick={() => setIsSizeOpen((prev) => !prev)}
                        className="flex items-center justify-between w-full text-[11px] font-inter uppercase tracking-[1.4px] text-ink hover:text-plum-noir py-0.5 focus:outline-none"
                      >
                        <span>
                          {selectedSize ? `US/CA ${selectedSize}` : "Select Size"}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-plum-noir transition-transform duration-200 ${
                            isSizeOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isSizeOpen && (
                        <div className="absolute top-full left-0 mt-1 w-full bg-pure-white border border-border-pearl shadow-lg z-20 flex flex-col py-1.5 max-h-56 overflow-y-auto">
                          {product.sizeOptions.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => {
                                setSelectedSize(sz);
                                setIsSizeOpen(false);
                              }}
                              className={`text-left text-[12px] font-inter transition-colors px-4 py-1.5 ${
                                selectedSize === sz
                                  ? "text-plum-noir font-semibold bg-pearl"
                                  : "text-ink hover:bg-pearl"
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Complimentary Engraving */}
                <div className="self-end w-full">
                  <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink mb-2 block">
                    Complimentary Engraving
                  </span>
                  <div
                    ref={engravingDropdownRef}
                    className="px-3.5 py-2.5 border border-border-pearl bg-pure-white relative"
                  >
                    <div className="flex items-center justify-between w-full py-0.5">
                      <label
                        htmlFor="engravingCheckbox"
                        className="cursor-pointer font-inter font-medium text-[11px] tracking-[1.3px] uppercase text-ink truncate pr-2"
                      >
                        {confirmedEngraving && engravingText
                          ? `Engraved: "${engravingText}"`
                          : "Add Custom Message"}
                      </label>
                      <input
                        type="checkbox"
                        id="engravingCheckbox"
                        checked={hasEngraving}
                        onChange={(e) => {
                          setHasEngraving(e.target.checked);
                          setIsEngravingOpen(e.target.checked);
                          if (!e.target.checked) {
                            setEngravingText("");
                            setEngravingFont("Garamond");
                            setConfirmedEngraving(false);
                          }
                        }}
                        className="accent-plum-noir"
                      />
                    </div>

                    {hasEngraving && isEngravingOpen && (
                      <div className="absolute top-full left-0 mt-1 w-full bg-pure-white border border-border-pearl shadow-xl z-20 flex flex-col p-4 space-y-4">
                        <div>
                          <label className="block font-inter font-medium text-[10.5px] tracking-wider uppercase text-ink mb-1.5">
                            Engraving Script
                          </label>
                          <div className="relative">
                            <select
                              value={engravingFont}
                              onChange={(e) => setEngravingFont(e.target.value)}
                              className="w-full h-10 border border-border-pearl bg-pure-white focus:outline-none focus:border-plum-noir px-3 font-inter text-[13px] text-ink appearance-none"
                            >
                              <option value="Garamond">
                                Garamond (Classic Script)
                              </option>
                              <option value="Helvetica">
                                Helvetica (Modern Sans)
                              </option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-muted">
                              <ChevronDown className="w-4 h-4" />
                            </div>
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between items-end mb-1.5">
                            <label className="block font-inter font-medium text-[10.5px] tracking-wider uppercase text-ink">
                              Inside Message
                            </label>
                            <span className="font-inter text-[11px] text-muted">
                              {engravingText.length}/20
                            </span>
                          </div>
                          <input
                            type="text"
                            maxLength={20}
                            value={engravingText}
                            onChange={(e) => setEngravingText(e.target.value)}
                            placeholder="e.g. Always & Forever"
                            className="w-full h-10 border border-border-pearl bg-pure-white focus:outline-none focus:border-plum-noir px-3 font-inter text-[13px] text-ink"
                          />
                        </div>

                        {engravingText && (
                          <div className="pt-3 border-t border-border-pearl text-center">
                            <p className="font-inter text-[10px] uppercase tracking-wider text-muted mb-2">
                              Live Preview
                            </p>
                            <div
                              className="text-ink py-2 px-4 bg-pearl border border-border-pearl inline-block min-w-[180px]"
                              style={{
                                fontFamily:
                                  engravingFont === "Garamond"
                                    ? "var(--font-cormorant), Georgia, serif"
                                    : "Helvetica, Arial, sans-serif",
                                fontSize:
                                  engravingFont === "Garamond"
                                    ? "22px"
                                    : "16px",
                                fontStyle:
                                  engravingFont === "Garamond"
                                    ? "italic"
                                    : "normal",
                              }}
                            >
                              {engravingText}
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmedEngraving(true);
                                setIsEngravingOpen(false);
                              }}
                              className="w-full h-10 mt-3 bg-plum-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.8px] uppercase hover:bg-velvet-noir transition-colors"
                            >
                              Confirm Engraving
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Quantity, Wishlist, Add to Bag & Buy Now Bar */}
            <div className="flex flex-wrap gap-3 mb-4">
              <div className="flex gap-3 flex-shrink-0 w-full sm:w-auto">
                <div className="flex items-center border border-border-pearl bg-pure-white h-[52px] flex-1 sm:flex-none">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="w-11 h-full flex items-center justify-center hover:bg-pearl transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5 text-ink" />
                  </button>
                  <span className="flex-1 sm:w-10 text-center font-inter text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="w-11 h-full flex items-center justify-center hover:bg-pearl transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5 text-ink" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`w-[52px] h-[52px] flex-shrink-0 border flex items-center justify-center transition-colors ${
                    wishlisted
                      ? "bg-plum-noir border-plum-noir text-pure-white"
                      : "bg-pure-white border-border-pearl hover:border-plum-noir text-ink"
                  }`}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  <Heart
                    className={`w-5 h-5 ${
                      wishlisted
                        ? "fill-pure-white stroke-pure-white"
                        : "fill-none stroke-current"
                    }`}
                  />
                </button>
              </div>

              <div className="flex gap-3 flex-1 min-w-[220px]">
                <button
                  type="button"
                  onClick={() => handleAddToBag(false)}
                  disabled={justAdded || isOutOfStock}
                  className={`flex-1 h-[52px] font-inter font-medium text-[11px] tracking-[1.6px] uppercase transition-colors flex items-center justify-center gap-2 ${
                    isOutOfStock
                      ? "bg-pearl text-muted cursor-not-allowed"
                      : justAdded
                        ? "bg-velvet-noir text-pure-white"
                        : "bg-plum-noir text-pure-white hover:bg-velvet-noir"
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 hidden sm:block" />
                      <span>{isOutOfStock ? "Out of Stock" : "Add to Bag"}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleAddToBag(true)}
                  disabled={isOutOfStock}
                  className={`flex-1 h-[52px] font-inter font-semibold text-[11px] tracking-[1.6px] uppercase transition-colors flex items-center justify-center ${
                    isOutOfStock
                      ? "bg-pearl text-muted cursor-not-allowed"
                      : "bg-pure-white border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white"
                  }`}
                >
                  Buy Now
                </button>
              </div>
            </div>

            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-5 inline-flex items-center justify-center gap-2 border border-border-pearl bg-pure-white py-3 text-[11px] font-inter font-medium uppercase tracking-[1.6px] text-ink hover:border-plum-noir hover:text-plum-noir transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Concierge on WhatsApp</span>
            </a>

            {/* US ZIP & Canada Postal Code Delivery Estimator */}
            <div className="border border-border-pearl bg-pearl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-ink">
                  Estimate Insured Delivery (USA &amp; Canada)
                </h2>
                <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-plum-noir font-semibold">
                  Insured Express
                </span>
              </div>
              <form onSubmit={handleCheckDelivery} className="flex gap-2">
                <input
                  type="text"
                  placeholder="US ZIP (10001) or CA Postal (M5V 2T6)"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="flex-1 w-0 h-10 border border-border-pearl bg-pure-white px-3 font-inter text-[13px] text-ink focus:outline-none focus:border-plum-noir"
                />
                <button
                  type="submit"
                  disabled={deliveryChecking || !postalCode.trim()}
                  className="flex-shrink-0 h-10 px-5 bg-plum-noir text-pure-white font-inter font-medium text-[11px] tracking-[1.4px] uppercase hover:bg-velvet-noir transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {deliveryChecking ? "Checking..." : "Check"}
                </button>
              </form>
              {deliveryResult?.serviceable && (
                <div className="flex items-start gap-2 text-plum-noir font-inter text-[12px] mt-3">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">
                      Insured Delivery to {deliveryResult.postalCode} (
                      {deliveryResult.country})
                    </p>
                    <p className="mt-0.5 text-muted">
                      Estimated arrival: <strong>{deliveryResult.estimatedRange}</strong>{" "}
                      via {deliveryResult.courier} (Adult signature required)
                    </p>
                  </div>
                </div>
              )}
              {deliveryResult && !deliveryResult.serviceable && (
                <div className="text-plum-noir font-inter text-[12px] mt-2">
                  {deliveryResult.message}
                </div>
              )}
            </div>

            {/* Mobile Trust Strip */}
            <div className="grid grid-cols-3 gap-2.5 lg:hidden mt-4">
              <div className="bg-pearl border border-border-pearl p-3 text-center">
                <Truck className="w-4 h-4 text-plum-noir mx-auto mb-1" />
                <span className="font-inter text-[9.5px] uppercase tracking-wider text-ink block">
                  US &amp; CA Ship
                </span>
              </div>
              <div className="bg-pearl border border-border-pearl p-3 text-center">
                <ShieldCheck className="w-4 h-4 text-plum-noir mx-auto mb-1" />
                <span className="font-inter text-[9.5px] uppercase tracking-wider text-ink block">
                  IGI &amp; GIA
                </span>
              </div>
              <div className="bg-pearl border border-border-pearl p-3 text-center">
                <RefreshCw className="w-4 h-4 text-plum-noir mx-auto mb-1" />
                <span className="font-inter text-[9.5px] uppercase tracking-wider text-ink block">
                  30-Day Returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Cool Pearl Band: Specifications & Velvet Noir Included Dossier */}
      <section className="w-full bg-pearl border-y border-border-pearl py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* Left Specs & Policies Tabs */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.2px] uppercase text-plum-noir mb-2.5">
              <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
              Technical Dossier
            </span>
            <h2 className="font-cormorant text-[32px] sm:text-[38px] text-ink font-normal leading-tight mb-6">
              Specifications &amp; Ownership Care
            </h2>

            <div className="flex flex-wrap border-b border-border-pearl mb-5 gap-6">
              {(
                [
                  { id: "specifications", label: "Specifications" },
                  { id: "shipping", label: "US & CA Shipping" },
                  { id: "return", label: "Returns & Warranty" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDetailTab(tab.id)}
                  className={`pb-3 font-inter text-[11px] font-semibold uppercase tracking-[1.5px] transition-colors border-b-2 -mb-[1px] ${
                    activeDetailTab === tab.id
                      ? "border-plum-noir text-plum-noir"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeDetailTab === "specifications" && (
              <div className="border border-border-pearl bg-pure-white text-[12.5px] font-inter divide-y divide-border-pearl">
                <div className="grid grid-cols-2 px-4 py-3">
                  <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                    Category
                  </span>
                  <span className="text-ink font-medium capitalize">
                    {product.category}
                  </span>
                </div>
                {(selectedColour || product.metalType) && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Metal Finish
                    </span>
                    <span className="text-ink font-medium">
                      {selectedColour || product.metalType}
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-2 px-4 py-3">
                  <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                    Metal Purity
                  </span>
                  <span className="text-ink font-medium">{selectedKarat}</span>
                </div>
                {selectedSize && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Size / Fit
                    </span>
                    <span className="text-ink font-medium">{selectedSize}</span>
                  </div>
                )}
                {selectedShape && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Diamond Cut
                    </span>
                    <span className="text-ink font-medium capitalize">
                      {selectedShape}
                    </span>
                  </div>
                )}
                {selectedCarat && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Diamond Carat
                    </span>
                    <span className="text-ink font-medium">{selectedCarat}</span>
                  </div>
                )}
                {product.settingStyle && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Setting Style
                    </span>
                    <span className="text-ink font-medium capitalize">
                      {product.settingStyle}
                    </span>
                  </div>
                )}
                {estMetalTotalGrams > 0 && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Est. Total Weight
                    </span>
                    <span className="text-ink font-medium">
                      {estMetalTotalGrams}g
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-2 px-4 py-3">
                  <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                    Diamond Grade
                  </span>
                  <span className="text-ink font-medium">
                    DEF Color / VS+ Clarity (Lab-Grown)
                  </span>
                </div>
                {hasEngraving && engravingText && (
                  <div className="grid grid-cols-2 px-4 py-3">
                    <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                      Engraving
                    </span>
                    <span className="text-ink font-medium">
                      {engravingFont} &mdash; &apos;{engravingText}&apos;
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-2 px-4 py-3">
                  <span className="text-muted uppercase tracking-[1.2px] text-[10.5px]">
                    Certification
                  </span>
                  <span className="text-plum-noir font-medium">
                    IGI &amp; GIA Laser-Inscribed
                  </span>
                </div>
              </div>
            )}

            {activeDetailTab === "shipping" && (
              <div className="border border-border-pearl bg-pure-white text-[13px] font-inter p-6 text-ink/85 leading-[1.7] space-y-3">
                <p className="font-semibold uppercase tracking-[1.5px] text-[11px] text-plum-noir">
                  Complimentary Insured USA &amp; Canada Delivery
                </p>
                <p>
                  Insured express courier delivery across the United States and
                  Canada is complimentary on qualifying orders over $500 USD.
                  All parcels carry full transit insurance and require an adult
                  signature upon arrival.
                </p>
                <Link
                  href="/shipping-warranty"
                  className="inline-flex items-center gap-1.5 text-plum-noir hover:text-velvet-noir font-medium text-[11px] uppercase tracking-[1.4px] pt-1"
                >
                  Explore Shipping &amp; Protection Details{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {activeDetailTab === "return" && (
              <div className="border border-border-pearl bg-pure-white text-[13px] font-inter p-6 text-ink/85 leading-[1.7] space-y-3">
                <p className="font-semibold uppercase tracking-[1.5px] text-[11px] text-plum-noir">
                  30-Day Easy Returns &amp; Lifetime Warranty
                </p>
                <p>
                  Enjoy a full 30-day return or exchange window on unworn items
                  in original packaging. Every {BRAND_CONFIG.name} piece also
                  carries our Lifetime Manufacturing Warranty covering prong
                  tightening, stone security checks, and studio polishing.
                </p>
                <Link
                  href="/return-refund-policy"
                  className="inline-flex items-center gap-1.5 text-plum-noir hover:text-velvet-noir font-medium text-[11px] uppercase tracking-[1.4px] pt-1"
                >
                  Read Return &amp; Warranty Policy{" "}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Right Velvet Noir "Included With Every Order" Dossier */}
          <div className="lg:col-span-5 bg-velvet-noir text-pure-white border border-pure-white/25 p-6 sm:p-8">
            <span className="inline-flex items-center gap-2 font-inter text-[10px] uppercase tracking-[2px] text-pearl/80 mb-2">
              Included With Every Order
            </span>
            <h3 className="font-cormorant text-[30px] text-pure-white font-normal leading-tight mb-6">
              The Collector Presentation Suite
            </h3>

            <div className="space-y-5 divide-y divide-pure-white/10">
              {INCLUDED_DOSSIER_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={
                      idx > 0
                        ? "pt-5 flex items-start gap-4"
                        : "flex items-start gap-4"
                    }
                  >
                    <div className="w-10 h-10 bg-plum-noir border border-pure-white/30 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-pure-white stroke-[1.6]" />
                    </div>
                    <div>
                      <h4 className="font-cormorant text-[21px] text-pure-white font-normal leading-snug">
                        {item.title}
                      </h4>
                      <p className="font-inter font-light text-[12.5px] text-pearl/75 leading-[1.6] mt-0.5">
                        {item.note}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 pt-5 border-t border-pure-white/15 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/certificate"
                className="font-inter text-[10.5px] uppercase tracking-[1.6px] text-pure-white hover:text-pearl underline underline-offset-4"
              >
                Verify Diamond Certification
              </Link>
              <Link
                href="/care"
                className="font-inter text-[10.5px] uppercase tracking-[1.6px] text-pearl/80 hover:text-pure-white underline underline-offset-4"
              >
                Fine Jewelry Care Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Find My Ring Size Modal */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-velvet-noir/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="find-size-modal-title"
            className="bg-pure-white border border-border-pearl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-muted hover:text-ink"
              aria-label="Close size guide"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-inter text-[10px] font-semibold uppercase tracking-[2px] text-plum-noir block mb-1">
              US &amp; Canada Standard Sizing
            </span>
            <h2
              id="find-size-modal-title"
              className="font-cormorant text-3xl text-ink mb-2"
            >
              Find Your Ring Size
            </h2>
            <p className="font-inter text-[12.5px] text-muted leading-relaxed mb-5">
              Measure the inside diameter of a ring that fits well, or wrap a
              strip of paper around your finger and match it to the chart below.
              When in doubt, size up.
            </p>

            <div className="border border-border-pearl overflow-hidden mb-5">
              <table className="w-full text-left font-inter text-xs border-collapse">
                <thead>
                  <tr className="bg-plum-noir text-pure-white">
                    <th className="py-2.5 px-4 font-medium">US / CA Size</th>
                    <th className="py-2.5 px-4 font-medium">Diameter</th>
                    <th className="py-2.5 px-4 font-medium">Circumference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-pearl">
                  {US_CA_SIZE_CHART_ROWS.map((row, i) => (
                    <tr
                      key={row.size}
                      className={i % 2 === 0 ? "bg-pure-white" : "bg-pearl"}
                    >
                      <td className="py-2 px-4 font-semibold text-ink">
                        Size {row.size}
                      </td>
                      <td className="py-2 px-4 text-muted">{row.diameter}</td>
                      <td className="py-2 px-4 text-muted">{row.circ}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Link
                href="/size-guide"
                className="font-inter text-[11px] font-semibold uppercase tracking-wider text-plum-noir hover:text-velvet-noir underline underline-offset-4"
              >
                Open Full Size Guide &rarr;
              </Link>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="px-5 py-2.5 bg-plum-noir text-pure-white font-inter text-[11px] uppercase tracking-widest hover:bg-velvet-noir transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
