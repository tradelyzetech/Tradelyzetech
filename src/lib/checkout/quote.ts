import { eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { pricingConfig, products, promoCodes } from "@/db/schema";
import {
  DEFAULT_PRICING_CONFIG,
  calculateDynamicPrice,
  type PricingConfigValues,
} from "@/lib/pricing";
import { computeManufacturingSku } from "@/lib/sku";
import { convertFromUsd, type SupportedCountry, type SupportedCurrency } from "@/config/currency";
import type { OrderItemPriceSnapshot, OrderPricingBreakdown } from "@/db/schema/types";

export const checkoutItemInputSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).max(20),
  selectedSize: z.string().max(40).nullable().optional(),
  selectedColour: z.string().max(60).nullable().optional(),
  selectedKarat: z.string().max(30).nullable().optional(),
  selectedShape: z.string().max(40).nullable().optional(),
  selectedDiamondWeight: z.string().max(40).nullable().optional(),
  engravingText: z.string().max(24).nullable().optional(),
  engravingFont: z.string().max(30).nullable().optional(),
});

export const checkoutQuoteInputSchema = z.object({
  items: z.array(checkoutItemInputSchema).min(1).max(25),
  country: z.enum(["US", "CA"]),
  promoCode: z.string().max(40).nullable().optional(),
});

export type CheckoutItemInput = z.infer<typeof checkoutItemInputSchema>;

export interface QuotedOrderLine {
  productId: string;
  productName: string;
  productSlug: string;
  sku: string;
  imageUrl: string | null;
  quantity: number;
  unitPriceUsd: number;
  lineTotalUsd: number;
  /** Unit price converted into order currency (USD or CAD), rounded to cents. */
  unitPrice: number;
  /** Line total converted into order currency (USD or CAD), rounded to cents. */
  lineTotal: number;
  selectedSize: string | null;
  selectedColour: string | null;
  selectedKarat: string | null;
  selectedShape: string | null;
  selectedDiamondWeight: string | null;
  engravingText: string | null;
  engravingFont: string | null;
  priceSnapshot: OrderItemPriceSnapshot;
}

export interface CheckoutQuoteResult {
  country: SupportedCountry;
  currency: SupportedCurrency;
  cadPerUsdRate: number;
  goldRate999Usd: number;
  lines: QuotedOrderLine[];
  subtotalUsd: number;
  discountUsd: number;
  shippingUsd: number;
  taxUsd: number;
  totalUsd: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  promoCodeUsed: string | null;
  promoId: string | null;
  promoMessage: string | null;
  breakdown: OrderPricingBreakdown;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

async function loadPricingConfigFromDb(): Promise<PricingConfigValues> {
  const db = getDb();
  const [row] = await db
    .select()
    .from(pricingConfig)
    .where(eq(pricingConfig.id, 1))
    .limit(1);

  if (!row) return DEFAULT_PRICING_CONFIG;

  return {
    rate999Usd: Number(row.rate999Usd) || DEFAULT_PRICING_CONFIG.rate999Usd,
    cadPerUsd: Number(row.cadPerUsd) || DEFAULT_PRICING_CONFIG.cadPerUsd,
    defaultTaxPct: Number(row.defaultTaxPct) || 0,
    freeShippingThresholdUsd:
      Number(row.freeShippingThresholdUsd) ||
      DEFAULT_PRICING_CONFIG.freeShippingThresholdUsd,
    usShippingFeeUsd: Number(row.usShippingFeeUsd) || 0,
    caShippingFeeUsd: Number(row.caShippingFeeUsd) || 25,
  };
}

/**
 * Authoritative server-side checkout quote calculator.
 * Ignores any price, discount, shipping, or total submitted by the browser.
 */
export async function computeServerCheckoutQuote(input: {
  items: CheckoutItemInput[];
  country: SupportedCountry;
  promoCode?: string | null;
}): Promise<CheckoutQuoteResult> {
  const db = getDb();
  const config = await loadPricingConfigFromDb();
  const currency: SupportedCurrency = input.country === "CA" ? "CAD" : "USD";
  const fx = currency === "CAD" ? config.cadPerUsd : 1;

  const productIds = Array.from(new Set(input.items.map((i) => i.productId)));
  const dbProducts = await db
    .select()
    .from(products)
    .where(inArray(products.id, productIds));

  const productById = new Map(dbProducts.map((p) => [p.id, p]));

  const lines: QuotedOrderLine[] = [];
  let subtotalUsd = 0;

  for (const item of input.items) {
    const product = productById.get(item.productId);
    if (!product || !product.isActive) {
      throw new Error("One or more items in your bag are no longer available.");
    }

    if (product.stockQuantity < item.quantity) {
      throw new Error(
        `Insufficient stock for "${product.name}". Only ${product.stockQuantity} left.`
      );
    }

    const dyn = calculateDynamicPrice(
      {
        priceUsd: Number(product.priceUsd) || 0,
        comparePriceUsd: product.comparePriceUsd
          ? Number(product.comparePriceUsd)
          : null,
        karat: product.karat,
        netGoldWeight: Number(product.netGoldWeight) || 0,
        diamondNetAmount: Number(product.diamondNetAmount) || 0,
        makingNetAmount: Number(product.makingNetAmount) || 0,
        otherNetAmount: Number(product.otherNetAmount) || 0,
        taxPercentage: Number(product.taxPercentage) || 0,
        sizeWeightVariants: product.sizeWeightVariants,
        diamondPriceMatrix: product.diamondPriceMatrix,
      },
      config,
      {
        karat: item.selectedKarat || product.karat,
        size: item.selectedSize || null,
        shape: item.selectedShape || null,
        carat: item.selectedDiamondWeight || null,
      }
    );

    const unitPriceUsd = dyn.priceUsd;
    const lineTotalUsd = unitPriceUsd * item.quantity;
    const unitPrice = round2(convertFromUsd(unitPriceUsd, currency, config.cadPerUsd));
    const lineTotal = round2(unitPrice * item.quantity);

    subtotalUsd += lineTotalUsd;

    lines.push({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      sku: computeManufacturingSku({
        baseSku: product.sku,
        karat: item.selectedKarat || product.karat,
        colour: item.selectedColour,
        shape: item.selectedShape,
        carat: item.selectedDiamondWeight,
        size: item.selectedSize,
      }),
      imageUrl: product.images[0] || null,
      quantity: item.quantity,
      unitPriceUsd,
      lineTotalUsd,
      unitPrice,
      lineTotal,
      selectedSize: item.selectedSize || null,
      selectedColour: item.selectedColour || null,
      selectedKarat: item.selectedKarat || product.karat || null,
      selectedShape: item.selectedShape || null,
      selectedDiamondWeight: item.selectedDiamondWeight || null,
      engravingText: item.engravingText?.trim() || null,
      engravingFont: item.engravingText?.trim() ? item.engravingFont || "Cormorant" : null,
      priceSnapshot: {
        goldRate999Usd: config.rate999Usd,
        karatRateUsd: round2(dyn.karatRateUsd),
        netGoldWeight: dyn.netGoldWeight,
        goldAmountUsd: round2(dyn.goldAmountUsd),
        diamondAmountUsd: round2(dyn.diamondAmountUsd),
        makingAmountUsd: round2(dyn.makingAmountUsd),
        otherAmountUsd: round2(dyn.otherAmountUsd),
        taxPercentage: dyn.taxPercentage,
        cadPerUsdRate: config.cadPerUsd,
      },
    });
  }

  // Promo code validation (strict DB lookup)
  let discountUsd = 0;
  let promoCodeUsed: string | null = null;
  let promoId: string | null = null;
  let promoMessage: string | null = null;

  const trimmedCode = input.promoCode?.trim().toUpperCase();
  if (trimmedCode) {
    const [promo] = await db
      .select()
      .from(promoCodes)
      .where(eq(promoCodes.code, trimmedCode))
      .limit(1);

    const now = new Date();
    if (!promo || !promo.isActive) {
      promoMessage = "Promo code is invalid or inactive.";
    } else if (promo.startDate && promo.startDate > now) {
      promoMessage = "Promo code is not active yet.";
    } else if (promo.endDate && promo.endDate < now) {
      promoMessage = "Promo code has expired.";
    } else if (promo.usageLimit !== null && promo.usageCount >= promo.usageLimit) {
      promoMessage = "Promo code usage limit reached.";
    } else if (subtotalUsd < Number(promo.minOrderUsd || 0)) {
      promoMessage = `Minimum order of $${Number(promo.minOrderUsd)} USD required.`;
    } else {
      const pct = Number(promo.discountPercentage) || 0;
      const rawDiscount = (subtotalUsd * pct) / 100;
      const maxCap = promo.maxDiscountUsd ? Number(promo.maxDiscountUsd) : Infinity;
      discountUsd = round2(Math.min(rawDiscount, maxCap, subtotalUsd));
      promoCodeUsed = promo.code;
      promoId = promo.id;
      promoMessage = `${promo.code} applied (${pct}% off).`;
    }
  }

  const afterDiscountUsd = Math.max(0, subtotalUsd - discountUsd);
  const shippingUsd =
    afterDiscountUsd >= config.freeShippingThresholdUsd
      ? 0
      : input.country === "CA"
        ? config.caShippingFeeUsd
        : config.usShippingFeeUsd;

  const taxUsd = 0; // Taxes already factored per-product dynamic pricing or duty-free export
  const totalUsd = round2(afterDiscountUsd + shippingUsd + taxUsd);

  const subtotal = round2(subtotalUsd * fx);
  const discount = round2(discountUsd * fx);
  const shipping = round2(shippingUsd * fx);
  const tax = round2(taxUsd * fx);
  const total = round2(Math.max(0, subtotal - discount + shipping + tax));

  const breakdown: OrderPricingBreakdown = {
    currency,
    cadPerUsdRate: config.cadPerUsd,
    goldRate999Usd: config.rate999Usd,
    subtotalUsd: round2(subtotalUsd),
    discountUsd,
    shippingUsd,
    taxUsd,
    totalUsd,
    totalInOrderCurrency: total,
  };

  return {
    country: input.country,
    currency,
    cadPerUsdRate: config.cadPerUsd,
    goldRate999Usd: config.rate999Usd,
    lines,
    subtotalUsd: round2(subtotalUsd),
    discountUsd,
    shippingUsd,
    taxUsd,
    totalUsd,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    promoCodeUsed,
    promoId,
    promoMessage,
    breakdown,
  };
}
