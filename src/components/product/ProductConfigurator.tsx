"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Award,
  PackageCheck,
  Star,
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
import { ProductGallery } from "./ProductGallery";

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

  const shapeOptions = useMemo(() => {
    const unique = new Set(
      product.diamondPriceMatrix
        .map((r) => r.shape)
        .filter((s) => Boolean(s && s.trim()))
    );
    return Array.from(unique);
  }, [product.diamondPriceMatrix]);

  const initialVariant = useMemo(
    () => getDefaultProductVariant(product),
    [product]
  );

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

  const caratOptions = useMemo(() => {
    if (selectedShape && product.diamondPriceMatrix.length > 0) {
      const forShape = product.diamondPriceMatrix
        .filter(
          (r) => r.shape.trim().toLowerCase() === selectedShape.trim().toLowerCase()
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
  }, [selectedShape, product.diamondWeightVariants, product.diamondPriceMatrix]);

  const handleSelectShape = (shape: string) => {
    setSelectedShape(shape);
    const forShape = product.diamondPriceMatrix
      .filter((r) => r.shape.trim().toLowerCase() === shape.trim().toLowerCase())
      .map((r) => r.carat);
    if (forShape.length > 0 && !forShape.includes(selectedCarat)) {
      setSelectedCarat(forShape[0]);
    }
  };
  const [engravingText, setEngravingText] = useState("");
  const [engravingFont, setEngravingFont] = useState("Cormorant");
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Delivery estimator (US ZIP / Canada Postal Code)
  const [postalCode, setPostalCode] = useState("");
  const [deliveryChecking, setDeliveryChecking] = useState(false);
  const [deliveryResult, setDeliveryResult] = useState<DeliveryEstimate | null>(
    null
  );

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

  const handleAddToBag = (redirectToCheckout = false) => {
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
      engravingText: engravingText.trim() || null,
      engravingFont: engravingText.trim() ? engravingFont : null,
      quantity: 1,
    });

    if (redirectToCheckout) {
      router.push("/checkout");
      return;
    }

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleCheckDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!postalCode.trim()) return;
    setDeliveryChecking(true);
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

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      {/* Left: Media Gallery */}
      <ProductGallery
        name={product.name}
        category={product.category}
        images={galleryImages}
        videoUrl={galleryVideo}
      />

      {/* Right: Details & Configurator */}
      <div className="flex flex-col space-y-6">
        <div className="border-b border-border-pearl pb-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
            {product.category} · SKU {activeSku}
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light leading-tight text-ink">
            {product.name}
          </h1>

          {reviewCount > 0 ? (
            <a
              href="#reviews"
              className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink"
            >
              <Star className="h-3.5 w-3.5 fill-plum-noir text-plum-noir" />
              <span className="font-medium">{reviewAverage.toFixed(1)}</span>
              <span className="text-muted">({reviewCount} reviews)</span>
            </a>
          ) : null}

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-serif text-3xl font-medium text-plum-noir">
              {formatFromUsd(livePrice.priceUsd)}
            </span>
            {livePrice.comparePriceUsd ? (
              <span className="text-sm text-muted line-through">
                {formatFromUsd(livePrice.comparePriceUsd)}
              </span>
            ) : null}
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
              {currency}
            </span>
          </div>

          {product.description ? (
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {product.description}
            </p>
          ) : null}
        </div>

        {/* Karat / Purity */}
        {product.availableKarats.length > 0 ? (
          <div>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Metal Purity:{" "}
              <span className="font-normal text-muted">{selectedKarat}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.availableKarats.map((karat) => (
                <button
                  key={karat}
                  type="button"
                  onClick={() => setSelectedKarat(karat)}
                  className={`border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    selectedKarat === karat
                      ? "border-plum-noir bg-plum-noir text-pure-white"
                      : "border-border-pearl bg-pure-white text-ink hover:border-plum-noir"
                  }`}
                >
                  {karat}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Metal Colour */}
        {product.colourOptions.length > 0 ? (
          <div>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Metal Colour:{" "}
              <span className="font-normal text-muted">{selectedColour}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.colourOptions.map((opt) => (
                <button
                  key={opt.name}
                  type="button"
                  onClick={() => setSelectedColour(opt.name)}
                  className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-colors ${
                    selectedColour === opt.name
                      ? "border-plum-noir bg-pearl font-medium text-plum-noir"
                      : "border-border-pearl text-ink hover:border-plum-noir"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-border-pearl"
                    style={{ backgroundColor: opt.hex || "#d9d9d9" }}
                  />
                  <span>{opt.name}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Diamond Shape & Carat */}
        {shapeOptions.length > 0 ? (
          <div>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Diamond Shape:{" "}
              <span className="font-normal text-muted">{selectedShape}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {shapeOptions.map((shape) => (
                <button
                  key={shape}
                  type="button"
                  onClick={() => handleSelectShape(shape)}
                  className={`border px-3.5 py-2 text-xs transition-colors ${
                    selectedShape === shape
                      ? "border-plum-noir bg-plum-noir text-pure-white"
                      : "border-border-pearl text-ink hover:border-plum-noir"
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {caratOptions.length > 0 ? (
          <div>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
              Diamond Weight:{" "}
              <span className="font-normal text-muted">{selectedCarat}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {caratOptions.map((carat) => (
                <button
                  key={carat}
                  type="button"
                  onClick={() => setSelectedCarat(carat)}
                  className={`border px-3.5 py-2 text-xs transition-colors ${
                    selectedCarat === carat
                      ? "border-plum-noir bg-plum-noir text-pure-white"
                      : "border-border-pearl text-ink hover:border-plum-noir"
                  }`}
                >
                  {carat}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Size */}
        {product.sizeOptions.length > 0 ? (
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                Size:{" "}
                <span className="font-normal text-muted">{selectedSize}</span>
              </p>
              <Link
                href="/size-guide"
                className="text-[11px] underline underline-offset-4 text-plum-noir hover:opacity-75"
              >
                Size Guide
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizeOptions.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`min-w-12 border px-3 py-2 text-xs transition-colors ${
                    selectedSize === sz
                      ? "border-plum-noir bg-plum-noir text-pure-white"
                      : "border-border-pearl text-ink hover:border-plum-noir"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Complimentary Engraving */}
        <div className="border border-border-pearl bg-pearl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="engraving-input"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink"
            >
              Complimentary Engraving (Optional)
            </label>
            <select
              aria-label="Engraving font"
              value={engravingFont}
              onChange={(e) => setEngravingFont(e.target.value)}
              className="border border-border-pearl bg-pure-white px-2.5 py-1 text-[11px] text-ink"
            >
              <option value="Cormorant">Serif</option>
              <option value="Inter">Modern Sans</option>
              <option value="Script">Script</option>
            </select>
          </div>
          <input
            id="engraving-input"
            type="text"
            maxLength={24}
            value={engravingText}
            onChange={(e) => setEngravingText(e.target.value)}
            placeholder="e.g. Forever · 02.14.2027 (max 24 chars)"
            className="w-full border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-plum-noir focus:outline-none"
          />
        </div>

        {/* Dynamic Price Breakdown Accordion */}
        {livePrice.hasLivePrice ? (
          <div className="border border-border-pearl">
            <button
              type="button"
              onClick={() => setBreakdownOpen((prev) => !prev)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-ink hover:bg-pearl transition-colors"
            >
              <span>Transparent Price Breakdown</span>
              <ChevronDown
                className={`h-4 w-4 text-plum-noir transition-transform ${
                  breakdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {breakdownOpen ? (
              <dl className="space-y-2 border-t border-border-pearl px-4 py-4 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">
                    Precious Metal ({livePrice.netGoldWeight.toFixed(2)}g ×{" "}
                    {selectedKarat}{" "}
                    {formatFromUsd(livePrice.karatRateUsd, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                    /g)
                  </dt>
                  <dd className="font-medium text-ink">
                    {formatFromUsd(livePrice.goldAmountUsd)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Lab-Grown Diamond</dt>
                  <dd className="font-medium text-ink">
                    {formatFromUsd(livePrice.diamondAmountUsd)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Master Setting &amp; Craftsmanship</dt>
                  <dd className="font-medium text-ink">
                    {formatFromUsd(livePrice.makingAmountUsd)}
                  </dd>
                </div>
                {livePrice.otherAmountUsd > 0 ? (
                  <div className="flex justify-between">
                    <dt className="text-muted">Additional Details</dt>
                    <dd className="font-medium text-ink">
                      {formatFromUsd(livePrice.otherAmountUsd)}
                    </dd>
                  </div>
                ) : null}
                <div className="flex justify-between border-t border-border-pearl pt-2">
                  <dt className="font-medium text-ink">Subtotal</dt>
                  <dd className="font-medium text-ink">
                    {formatFromUsd(livePrice.subtotalUsd)}
                  </dd>
                </div>
                {livePrice.taxPercentage > 0 ? (
                  <div className="flex justify-between">
                    <dt className="text-muted">Tax ({livePrice.taxPercentage}%)</dt>
                    <dd className="font-medium text-ink">
                      {formatFromUsd(livePrice.taxAmountUsd)}
                    </dd>
                  </div>
                ) : null}
                <div className="flex justify-between border-t border-border-pearl pt-2 font-semibold text-plum-noir">
                  <dt>Total Price ({currency})</dt>
                  <dd>{formatFromUsd(livePrice.priceUsd)}</dd>
                </div>
              </dl>
            ) : null}
          </div>
        ) : null}

        {/* CTAs */}
        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={() => handleAddToBag(false)}
            className="flex w-full items-center justify-center gap-2.5 bg-plum-noir py-4 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>
                  Add to Bag — {formatFromUsd(livePrice.priceUsd)}
                </span>
              </>
            )}
          </button>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleAddToBag(true)}
              className="border border-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
            >
              Buy Now
            </button>
            <a
              href={whatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-border-pearl py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ink hover:border-plum-noir hover:text-plum-noir transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* US ZIP / Canada Postal Code Delivery Estimator */}
        <div className="border-t border-border-pearl pt-5">
          <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
            Insured Delivery Estimator (USA &amp; Canada)
          </p>
          <form onSubmit={handleCheckDelivery} className="flex gap-2">
            <input
              type="text"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
              placeholder="US ZIP (10001) or CA Postal (M5V 2T6)"
              className="flex-1 border border-border-pearl px-3.5 py-2.5 text-xs text-ink placeholder:text-muted/60 focus:border-plum-noir focus:outline-none"
            />
            <button
              type="submit"
              disabled={deliveryChecking}
              className="border border-plum-noir bg-pure-white px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors disabled:opacity-50"
            >
              {deliveryChecking ? "..." : "Check"}
            </button>
          </form>
          {deliveryResult ? (
            <p
              className={`mt-2.5 text-xs ${
                deliveryResult.serviceable ? "text-plum-noir" : "text-muted"
              }`}
            >
              {deliveryResult.serviceable
                ? `Estimated insured delivery to ${deliveryResult.postalCode}: ${deliveryResult.estimatedRange} via ${deliveryResult.courier} (signature required).`
                : deliveryResult.message}
            </p>
          ) : null}
        </div>

        {/* Included Dossier */}
        <div className="grid grid-cols-1 gap-3 border-t border-border-pearl pt-5 sm:grid-cols-2">
          {[
            { icon: ShieldCheck, label: "Official IGI / GIA Certificate" },
            { icon: PackageCheck, label: "Velvet Ring Box & Travel Pouch" },
            { icon: Truck, label: "Insured Express US & CA Delivery" },
            { icon: Award, label: "30-Day Returns & Lifetime Care" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 text-xs text-muted"
            >
              <Icon className="h-4 w-4 shrink-0 text-plum-noir" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
