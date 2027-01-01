"use client";

import { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ProductView } from "@/lib/catalog";
import { getDefaultProductVariant } from "@/lib/pricing";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useWishlist } from "@/lib/wishlist";
import { MediaImage } from "@/components/media/MediaImage";

const DEFAULT_METAL_SWATCHES: Record<string, string> = {
  "white gold": "#E5E7EB",
  "14k white gold": "#E5E7EB",
  "yellow gold": "#D8C292",
  "14k yellow gold": "#D8C292",
  gold: "#D8C292",
  "rose gold": "#D9A89B",
  "14k rose gold": "#D9A89B",
  platinum: "#D1D5DB",
  silver: "#E2E8F0",
};

function resolveSwatchHex(name: string, customHex?: string | null): string {
  if (customHex) return customHex;
  const key = String(name || "").toLowerCase().trim();
  return DEFAULT_METAL_SWATCHES[key] || "#D1D5DB";
}

interface ProductCardProps {
  product: ProductView;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const { formatFromUsd } = useCurrency();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const metalSwatches = useMemo(() => {
    if (
      Array.isArray(product.colourVariants) &&
      product.colourVariants.length > 0
    ) {
      return product.colourVariants
        .filter((v) => v?.name)
        .map((v) => ({
          name: v.name,
          hex: resolveSwatchHex(v.name, v.hex),
          image: v.images?.find((u) => u && u.trim() !== "") || null,
        }));
    }

    if (
      Array.isArray(product.colourOptions) &&
      product.colourOptions.length > 0
    ) {
      return product.colourOptions.map((opt) => ({
        name: opt.name,
        hex: resolveSwatchHex(opt.name, opt.hex),
        image: null,
      }));
    }

    const fallbackLabel = product.metalType || "White Gold";
    return [
      {
        name: fallbackLabel,
        hex: resolveSwatchHex(fallbackLabel),
        image: null,
      },
    ];
  }, [product]);

  const [selectedMetalName, setSelectedMetalName] = useState<string>(
    metalSwatches[0]?.name || ""
  );

  const activeMetal =
    metalSwatches.find((s) => s.name === selectedMetalName) || metalSwatches[0];

  const wishlisted = isWishlisted(product.id);
  const displayPriceUsd = product.livePriceUsd;
  const isOnSale =
    product.comparePriceUsd !== null &&
    product.comparePriceUsd > displayPriceUsd;
  const isOutOfStock = product.stockQuantity <= 0;

  const handleToggleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    const defaultVariant = getDefaultProductVariant(product);
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      sku: product.sku,
      imageUrl: activeMetal?.image || product.images[0] || null,
      unitPriceUsd: displayPriceUsd,
      selectedSize: defaultVariant.size || null,
      selectedColour:
        activeMetal?.name || product.colourOptions[0]?.name || null,
      selectedKarat: defaultVariant.karat || product.karat,
      selectedShape: defaultVariant.shape || null,
      selectedDiamondWeight: defaultVariant.carat || null,
      quantity: 1,
    });
  };

  const handleCardClick = () => {
    router.push(`/shop/${product.slug}`);
  };

  const displayImage = activeMetal?.image || product.images[0] || null;
  const activeMetalDisplay = activeMetal?.name
    ? `${product.karat ? `${product.karat} ` : ""}${activeMetal.name}`.trim()
    : product.metalType || "";

  return (
    <div
      onClick={handleCardClick}
      className="group bg-pure-white border border-border-pearl rounded-sm relative flex flex-col transition-all duration-300 hover:border-plum-noir hover:shadow-[0_15px_35px_rgba(35,15,29,0.08)] overflow-hidden h-full cursor-pointer"
    >
      {/* Image Container */}
      <div
        className={`w-full overflow-hidden relative bg-pearl ${
          compact ? "aspect-[5/4]" : "aspect-square"
        }`}
      >
        {isOutOfStock ? (
          <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 bg-velvet-noir text-pure-white px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-inter font-medium tracking-[1.2px] sm:tracking-[1.5px] uppercase">
            OUT OF STOCK
          </div>
        ) : isOnSale ? (
          <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 bg-plum-noir text-pure-white px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-inter font-semibold tracking-[1.2px] sm:tracking-[1.5px] uppercase">
            LIMITED OFFER
          </div>
        ) : null}

        {/* Wishlist Heart Icon */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          className={`absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 p-2 sm:p-2.5 rounded-full shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
            wishlisted
              ? "bg-plum-noir hover:bg-velvet-noir text-pure-white"
              : "bg-pure-white/90 backdrop-blur-sm hover:bg-pure-white text-plum-noir"
          }`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-4 h-4 sm:w-[18px] sm:h-[18px] transition-colors duration-300 ${
              wishlisted
                ? "fill-pure-white stroke-pure-white"
                : "stroke-plum-noir fill-none"
            }`}
          />
        </button>

        <Link
          href={`/shop/${product.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="relative block w-full h-full"
        >
          <MediaImage
            src={displayImage}
            alt={product.name}
            fill
            sizes={
              compact
                ? "(max-width: 640px) 80vw, (max-width: 1024px) 46vw, 25vw"
                : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            }
            transformWidth={680}
            fallbackLabel={product.category}
            className="object-cover transition-transform duration-[450ms] ease-out group-hover:scale-[1.04]"
          />
        </Link>
      </div>

      {/* Product Details */}
      <div
        className={`flex flex-col flex-grow relative min-w-0 ${
          compact
            ? "p-3.5 sm:p-4 pb-4 lg:pb-14"
            : "p-3.5 sm:p-5 lg:p-6 pb-4 lg:pb-16"
        }`}
      >
        <span className="font-inter font-medium text-[9.5px] sm:text-[10px] tracking-[1.5px] uppercase text-plum-noir mb-1 sm:mb-1.5 block">
          {product.category}
        </span>

        <h3 className="font-cormorant font-medium text-[17px] sm:text-[19px] lg:text-[20px] text-ink leading-snug mb-2 hover:text-plum-noir transition-colors duration-300 line-clamp-2">
          <Link
            href={`/shop/${product.slug}`}
            onClick={(e) => e.stopPropagation()}
          >
            {product.name}
          </Link>
        </h3>

        {/* Interactive Metal Swatches */}
        {metalSwatches.length > 0 && (
          <div
            className="flex items-center gap-1.5 sm:gap-2 mb-3 flex-wrap"
            onClick={(e) => e.stopPropagation()}
          >
            {metalSwatches.map((swatch) => {
              const isSelected = activeMetal?.name === swatch.name;
              return (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedMetalName(swatch.name);
                  }}
                  aria-label={`Select ${swatch.name}`}
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full transition-all duration-200 border shrink-0 ${
                    isSelected
                      ? "ring-2 ring-offset-2 ring-plum-noir border-plum-noir/40 scale-105"
                      : "border-ink/25 hover:scale-110"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              );
            })}
            <span className="text-[10.5px] sm:text-[11px] font-inter font-light text-muted ml-0.5 capitalize truncate max-w-[110px] sm:max-w-none">
              {activeMetalDisplay}
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-auto space-y-1">
          {isOnSale ? (
            <div className="space-y-0.5 sm:space-y-1">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="font-inter font-semibold text-[15px] sm:text-[16px] text-ink">
                  {formatFromUsd(displayPriceUsd)}
                </span>
                <span className="font-inter line-through text-[12.5px] sm:text-[14px] text-muted">
                  {formatFromUsd(product.comparePriceUsd!)}
                </span>
              </div>
              {product.hasLivePrice && product.taxPercentage > 0 && (
                <p className="text-[11px] text-muted font-light -mt-1">
                  Incl. Tax
                </p>
              )}
              <p className="font-inter font-medium text-[11px] sm:text-[12px] text-plum-noir">
                Save {formatFromUsd(product.comparePriceUsd! - displayPriceUsd)}
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="font-inter font-semibold text-[15px] sm:text-[16px] text-ink">
                {formatFromUsd(displayPriceUsd)}
              </p>
              {product.hasLivePrice && product.taxPercentage > 0 && (
                <p className="text-[11px] text-muted font-light">Incl. Tax</p>
              )}
            </div>
          )}
        </div>

        {/* Slide-in Quick Add Button (Desktop hover) */}
        <div className="hidden lg:block absolute bottom-0 left-0 w-full overflow-hidden transition-all duration-300 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 h-[48px]">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full h-full font-inter font-medium text-[11px] tracking-[1.8px] uppercase transition-colors duration-300 ${
              isOutOfStock
                ? "bg-pearl text-muted cursor-not-allowed"
                : "bg-plum-noir text-pure-white hover:bg-velvet-noir"
            }`}
          >
            {isOutOfStock ? "Out of Stock" : "Add to Bag"}
          </button>
        </div>
      </div>
    </div>
  );
}
