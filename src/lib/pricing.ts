import { CURRENCIES, convertFromUsd, formatMoney, type SupportedCurrency } from "@/config/currency";
import type {
  DiamondPriceMatrixRow,
  SizeWeightVariant,
} from "@/db/schema/types";

export interface DynamicPriceInput {
  priceUsd: number;
  comparePriceUsd?: number | null;
  karat?: string | null;
  netGoldWeight?: number | null;
  diamondNetAmount?: number | null;
  makingNetAmount?: number | null;
  otherNetAmount?: number | null;
  taxPercentage?: number | null;
  sizeWeightVariants?: SizeWeightVariant[];
  diamondPriceMatrix?: DiamondPriceMatrixRow[];
}

export interface DynamicPriceVariant {
  karat?: string | null;
  size?: string | null;
  shape?: string | null;
  carat?: string | null;
}

export interface PricingConfigValues {
  rate999Usd: number;
  cadPerUsd: number;
  defaultTaxPct: number;
  freeShippingThresholdUsd: number;
  usShippingFeeUsd: number;
  caShippingFeeUsd: number;
}

export const DEFAULT_PRICING_CONFIG: PricingConfigValues = {
  rate999Usd: 95,
  cadPerUsd: CURRENCIES.CA.defaultRateFromUsd,
  defaultTaxPct: 0,
  freeShippingThresholdUsd: 500,
  usShippingFeeUsd: 0,
  caShippingFeeUsd: 25,
};

export interface DynamicPriceResult {
  hasLivePrice: boolean;
  /** Final rounded unit price in USD basis. */
  priceUsd: number;
  /** Optional compare-at price in USD basis. */
  comparePriceUsd: number | null;
  /** Karat rate in USD per gram. */
  karatRateUsd: number;
  netGoldWeight: number;
  goldAmountUsd: number;
  diamondAmountUsd: number;
  makingAmountUsd: number;
  otherAmountUsd: number;
  subtotalUsd: number;
  taxPercentage: number;
  taxAmountUsd: number;
  formattedUsd: string;
}

export interface DefaultVariantSource {
  karat?: string | null;
  availableKarats?: string[];
  sizeOptions?: string[];
  diamondWeightVariants?: string[];
  diamondPriceMatrix?: DiamondPriceMatrixRow[];
}

/**
 * Returns the canonical default variant used consistently across:
 * - Storefront listing cards (/, /shop, /offers)
 * - Product Detail initial state (ProductConfigurator)
 * - Schema.org Product JSON-LD price
 * Eliminates price jumps when clicking from a card to its PDP.
 */
export function getDefaultProductVariant(
  product: DefaultVariantSource
): DynamicPriceVariant {
  const defaultKarat = product.availableKarats?.[0] || product.karat || "14K";
  const defaultSize = product.sizeOptions?.[0] || null;
  const shapes = Array.from(
    new Set(
      (product.diamondPriceMatrix || [])
        .map((r) => r.shape)
        .filter((s) => Boolean(s && s.trim()))
    )
  );
  const defaultShape = shapes[0] || null;

  let defaultCarat: string | null = null;
  if (defaultShape && product.diamondPriceMatrix?.length) {
    const forShape = product.diamondPriceMatrix.filter(
      (r) => r.shape.trim().toLowerCase() === defaultShape.trim().toLowerCase()
    );
    defaultCarat = forShape[0]?.carat || null;
  }
  if (!defaultCarat) {
    defaultCarat =
      product.diamondWeightVariants?.[0] ||
      product.diamondPriceMatrix?.[0]?.carat ||
      null;
  }

  return {
    karat: defaultKarat,
    size: defaultSize,
    shape: defaultShape,
    carat: defaultCarat,
  };
}

/**
 * Computes the karat multiplier out of 24K reference rate.
 * Mirrors Bhavnagar-Ecom's dynamic pricing rules:
 * 22K -> 22, 18K -> 18, 14K -> 14, 10K -> 10, 9K -> 9, Platinum -> 24 reference.
 */
export function getKaratMultiplier(karat?: string | null): number {
  const raw = String(karat || "14K").trim().toLowerCase();
  if (raw.includes("platinum") || raw.includes("950")) return 24;
  if (raw.includes("22")) return 22;
  if (raw.includes("18")) return 18;
  if (raw.includes("14")) return 14;
  if (raw.includes("10")) return 10;
  if (raw.includes("9")) return 9;
  const match = raw.match(/(\d+)/);
  if (match) {
    const parsed = Number.parseInt(match[1], 10);
    if (parsed > 0 && parsed <= 24) return parsed;
  }
  return 14;
}

/**
 * Calculates live dynamic jewelry price in USD basis.
 * Shared strictly between storefront preview AND Phase 6 server-side checkout recalculation.
 */
export function calculateDynamicPrice(
  product: DynamicPriceInput,
  config: Pick<PricingConfigValues, "rate999Usd" | "defaultTaxPct">,
  variant: DynamicPriceVariant = {}
): DynamicPriceResult {
  const rate999Usd = Number(config.rate999Usd) || 0;

  // Resolve size-specific gold weight override if available
  const baseWeight = Number(product.netGoldWeight) || 0;
  const sizeOverride = variant.size
    ? product.sizeWeightVariants?.find(
        (v) => v.size.trim().toLowerCase() === variant.size!.trim().toLowerCase()
      )
    : undefined;
  const netGoldWeight =
    sizeOverride && Number(sizeOverride.netGoldWeight) > 0
      ? Number(sizeOverride.netGoldWeight)
      : baseWeight;

  // Resolve diamond matrix override if shape/carat matches
  const baseDiamond = Number(product.diamondNetAmount) || 0;
  const matrixRow = findDiamondMatrixRow(
    product.diamondPriceMatrix,
    variant.shape,
    variant.carat
  );
  const diamondAmountUsd =
    matrixRow && Number(matrixRow.diamondNetAmount) >= 0
      ? Number(matrixRow.diamondNetAmount)
      : baseDiamond;

  const makingAmountUsd = Number(product.makingNetAmount) || 0;
  const otherAmountUsd = Number(product.otherNetAmount) || 0;
  const effectiveKarat = variant.karat || product.karat || "14K";
  const hasExplicitProductTax =
    product.taxPercentage !== null &&
    product.taxPercentage !== undefined &&
    Number.isFinite(Number(product.taxPercentage));
  const taxPercentage = hasExplicitProductTax
    ? Math.max(0, Number(product.taxPercentage))
    : Math.max(0, Number(config.defaultTaxPct) || 0);

  if (rate999Usd > 0 && netGoldWeight > 0) {
    const multiplier = getKaratMultiplier(effectiveKarat);
    const karatRateUsd = (rate999Usd / 24) * multiplier;
    const goldAmountUsd = netGoldWeight * karatRateUsd;
    const subtotalUsd =
      goldAmountUsd + diamondAmountUsd + makingAmountUsd + otherAmountUsd;
    const taxAmountUsd = subtotalUsd * (taxPercentage / 100);
    const roundedUsd = Math.round(subtotalUsd + taxAmountUsd);
    const rawCompare =
      matrixRow?.comparePriceUsd ?? product.comparePriceUsd ?? null;
    const comparePriceUsd =
      rawCompare && rawCompare > roundedUsd ? Math.round(rawCompare) : null;

    return {
      hasLivePrice: true,
      priceUsd: roundedUsd,
      comparePriceUsd,
      karatRateUsd,
      netGoldWeight,
      goldAmountUsd,
      diamondAmountUsd,
      makingAmountUsd,
      otherAmountUsd,
      subtotalUsd,
      taxPercentage,
      taxAmountUsd,
      formattedUsd: formatMoney(roundedUsd, "USD"),
    };
  }

  // Fallback to manual USD price
  const fallbackUsd = Math.round(Number(product.priceUsd) || 0);
  const fallbackCompare =
    product.comparePriceUsd && product.comparePriceUsd > fallbackUsd
      ? Math.round(product.comparePriceUsd)
      : null;

  return {
    hasLivePrice: false,
    priceUsd: fallbackUsd,
    comparePriceUsd: fallbackCompare,
    karatRateUsd: 0,
    netGoldWeight: 0,
    goldAmountUsd: 0,
    diamondAmountUsd: 0,
    makingAmountUsd: 0,
    otherAmountUsd: 0,
    subtotalUsd: fallbackUsd,
    taxPercentage,
    taxAmountUsd: 0,
    formattedUsd: formatMoney(fallbackUsd, "USD"),
  };
}

export function findDiamondMatrixRow(
  matrix: DiamondPriceMatrixRow[] | undefined,
  shape?: string | null,
  carat?: string | null
): DiamondPriceMatrixRow | undefined {
  if (!matrix?.length) return undefined;

  const normShape = shape?.trim().toLowerCase();
  const normCarat = carat?.trim().toLowerCase();

  // Exact (shape, carat) match takes priority — never fall back across mismatched shapes
  if (normShape && normCarat) {
    return matrix.find(
      (row) =>
        row.shape.trim().toLowerCase() === normShape &&
        row.carat.trim().toLowerCase() === normCarat
    );
  }

  if (normCarat && !normShape) {
    return matrix.find((row) => row.carat.trim().toLowerCase() === normCarat);
  }

  if (normShape && !normCarat) {
    return matrix.find((row) => row.shape.trim().toLowerCase() === normShape);
  }

  return undefined;
}

export function formatDynamicPrice(
  usdAmount: number,
  currency: SupportedCurrency,
  cadPerUsdRate: number
): string {
  return formatMoney(convertFromUsd(usdAmount, currency, cadPerUsdRate), currency);
}
