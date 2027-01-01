import { and, asc, desc, eq } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { getDb } from "@/db";
import {
  collections,
  homepageSettings,
  pricingConfig,
  products,
  promoCodes,
  reviews,
  settingStyles,
  type Product,
} from "@/db/schema";
import type {
  ColourVariant,
  DiamondPriceMatrixRow,
  SizeWeightVariant,
} from "@/db/schema/types";
import {
  DEFAULT_PRICING_CONFIG,
  calculateDynamicPrice,
  getDefaultProductVariant,
  type PricingConfigValues,
} from "./pricing";

export interface ColourSwatchOption {
  name: string;
  hex: string | null;
}

export interface ProductView {
  id: string;
  name: string;
  slug: string;
  sku: string | null;
  styleNumber: string | null;
  description: string | null;
  category: string;
  settingStyle: string | null;
  collectionIds: string[];
  seoTitle: string | null;
  seoDescription: string | null;
  priceUsd: number;
  comparePriceUsd: number | null;
  /** Computed live USD price using current 24K reference rate. */
  livePriceUsd: number;
  hasLivePrice: boolean;
  metalType: string | null;
  karat: string;
  weightGrams: number;
  netGoldWeight: number;
  otherDiamondWeight: number;
  diamondNetAmount: number;
  makingNetAmount: number;
  otherNetAmount: number;
  taxPercentage: number;
  stoneType: string | null;
  sizeOptions: string[];
  colourOptions: ColourSwatchOption[];
  availableKarats: string[];
  colourVariants: ColourVariant[];
  diamondWeightVariants: string[];
  sizeWeightVariants: SizeWeightVariant[];
  diamondPriceMatrix: DiamondPriceMatrixRow[];
  images: string[];
  videoUrl: string | null;
  stockQuantity: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface CollectionView {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  coverImageUrl: string | null;
}

export interface SettingStyleView {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
}

export interface ReviewView {
  id: string;
  userName: string;
  rating: number;
  reviewText: string | null;
  isVerifiedPurchase: boolean;
  createdAt: string;
}

export interface PromoCodeView {
  id: string;
  code: string;
  discountPercentage: number;
  collectionName: string | null;
  collectionSlug: string | null;
  startDate: string | null;
  endDate: string | null;
}

function parseColourOptions(raw: string[]): ColourSwatchOption[] {
  return raw
    .map((entry) => {
      if (typeof entry !== "string") return null;
      if (entry.includes("|")) {
        const [name, hex] = entry.split("|");
        return {
          name: name.trim(),
          hex: hex?.trim() || null,
        };
      }
      return { name: entry.trim(), hex: null };
    })
    .filter((item): item is ColourSwatchOption => Boolean(item?.name));
}

function mapProduct(row: Product, config: PricingConfigValues): ProductView {
  const basePriceUsd = Number(row.priceUsd) || 0;
  const comparePriceUsd = row.comparePriceUsd ? Number(row.comparePriceUsd) : null;
  const netGoldWeight = Number(row.netGoldWeight) || 0;
  const diamondNetAmount = Number(row.diamondNetAmount) || 0;
  const makingNetAmount = Number(row.makingNetAmount) || 0;
  const otherNetAmount = Number(row.otherNetAmount) || 0;
  const taxPercentage = Number(row.taxPercentage) || 0;

  const availableKarats = row.availableKarats?.length
    ? row.availableKarats
    : [row.karat || "14K"];
  const defaultVariant = getDefaultProductVariant({
    karat: row.karat,
    availableKarats,
    sizeOptions: row.sizeOptions || [],
    diamondWeightVariants: row.diamondWeightVariants || [],
    diamondPriceMatrix: row.diamondPriceMatrix || [],
  });

  const dynamic = calculateDynamicPrice(
    {
      priceUsd: basePriceUsd,
      comparePriceUsd,
      karat: row.karat,
      netGoldWeight,
      diamondNetAmount,
      makingNetAmount,
      otherNetAmount,
      taxPercentage,
      sizeWeightVariants: row.sizeWeightVariants,
      diamondPriceMatrix: row.diamondPriceMatrix,
    },
    config,
    defaultVariant
  );

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    sku: row.sku,
    styleNumber: row.styleNumber,
    description: row.description,
    category: row.category,
    settingStyle: row.settingStyle,
    collectionIds: row.collectionIds || [],
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    priceUsd: basePriceUsd,
    comparePriceUsd: dynamic.comparePriceUsd,
    livePriceUsd: dynamic.priceUsd,
    hasLivePrice: dynamic.hasLivePrice,
    metalType: row.metalType,
    karat: row.karat || "14K",
    weightGrams: Number(row.weightGrams) || 0,
    netGoldWeight,
    otherDiamondWeight: Number(row.otherDiamondWeight) || 0,
    diamondNetAmount,
    makingNetAmount,
    otherNetAmount,
    taxPercentage,
    stoneType: row.stoneType,
    sizeOptions: row.sizeOptions || [],
    colourOptions: parseColourOptions(row.colourOptions || []),
    availableKarats: row.availableKarats?.length ? row.availableKarats : [row.karat || "14K"],
    colourVariants: row.colourVariants || [],
    diamondWeightVariants: row.diamondWeightVariants || [],
    sizeWeightVariants: row.sizeWeightVariants || [],
    diamondPriceMatrix: row.diamondPriceMatrix || [],
    images: row.images || [],
    videoUrl: row.videoUrl,
    stockQuantity: row.stockQuantity ?? 0,
    isFeatured: row.isFeatured,
    isActive: row.isActive,
    createdAt: row.createdAt.toISOString(),
  };
}

export const getPricingConfig = unstable_cache(
  async (): Promise<PricingConfigValues> => {
    try {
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
    } catch (err) {
      console.error("getPricingConfig failed, using defaults:", err);
      return DEFAULT_PRICING_CONFIG;
    }
  },
  ["pricing-config"],
  { revalidate: 300, tags: ["pricing"] }
);

export const getHomepageSettings = unstable_cache(
  async () => {
    try {
      const db = getDb();
      const [row] = await db
        .select()
        .from(homepageSettings)
        .where(eq(homepageSettings.id, 1))
        .limit(1);
      return row || null;
    } catch {
      return null;
    }
  },
  ["homepage-settings"],
  { revalidate: 300, tags: ["homepage"] }
);

export const getActiveCollections = unstable_cache(
  async (): Promise<CollectionView[]> => {
    try {
      const db = getDb();
      const rows = await db
        .select({
          id: collections.id,
          name: collections.name,
          slug: collections.slug,
          description: collections.description,
          coverImageUrl: collections.coverImageUrl,
        })
        .from(collections)
        .where(eq(collections.isActive, true))
        .orderBy(asc(collections.sortOrder), asc(collections.name));
      return rows;
    } catch (err) {
      console.error("getActiveCollections failed:", err);
      return [];
    }
  },
  ["active-collections"],
  { revalidate: 300, tags: ["catalog"] }
);

export const getVisibleSettingStyles = unstable_cache(
  async (): Promise<SettingStyleView[]> => {
    try {
      const db = getDb();
      return await db
        .select({
          id: settingStyles.id,
          name: settingStyles.name,
          slug: settingStyles.slug,
          imageUrl: settingStyles.imageUrl,
        })
        .from(settingStyles)
        .where(eq(settingStyles.isVisible, true))
        .orderBy(asc(settingStyles.sortOrder), asc(settingStyles.name));
    } catch (err) {
      console.error("getVisibleSettingStyles failed:", err);
      return [];
    }
  },
  ["visible-setting-styles"],
  { revalidate: 300, tags: ["catalog"] }
);

export const getAllActiveProducts = unstable_cache(
  async (): Promise<ProductView[]> => {
    try {
      const [db, config] = await Promise.all([
        Promise.resolve(getDb()),
        getPricingConfig(),
      ]);
      const rows = await db
        .select()
        .from(products)
        .where(eq(products.isActive, true))
        .orderBy(desc(products.isFeatured), desc(products.createdAt));

      return rows.map((row) => mapProduct(row, config));
    } catch (err) {
      console.error("getAllActiveProducts failed:", err);
      return [];
    }
  },
  ["all-active-products"],
  { revalidate: 300, tags: ["catalog", "pricing"] }
);

export const getFeaturedProducts = unstable_cache(
  async (limit = 6): Promise<ProductView[]> => {
    try {
      const [db, config] = await Promise.all([
        Promise.resolve(getDb()),
        getPricingConfig(),
      ]);
      const rows = await db
        .select()
        .from(products)
        .where(and(eq(products.isActive, true), eq(products.isFeatured, true)))
        .orderBy(desc(products.createdAt))
        .limit(limit);

      return rows.map((row) => mapProduct(row, config));
    } catch (err) {
      console.error("getFeaturedProducts failed:", err);
      return [];
    }
  },
  ["featured-products"],
  { revalidate: 300, tags: ["catalog", "pricing"] }
);

export async function getProductBySlug(slug: string): Promise<ProductView | null> {
  try {
    const [db, config] = await Promise.all([
      Promise.resolve(getDb()),
      getPricingConfig(),
    ]);
    const [row] = await db
      .select()
      .from(products)
      .where(and(eq(products.slug, slug), eq(products.isActive, true)))
      .limit(1);

    if (!row) return null;
    return mapProduct(row, config);
  } catch (err) {
    console.error("getProductBySlug failed:", err);
    return null;
  }
}

export const getActivePromoCodes = unstable_cache(
  async (): Promise<PromoCodeView[]> => {
    try {
      const db = getDb();
      const rows = await db
        .select({
          id: promoCodes.id,
          code: promoCodes.code,
          discountPercentage: promoCodes.discountPercentage,
          collectionName: collections.name,
          collectionSlug: collections.slug,
          startDate: promoCodes.startDate,
          endDate: promoCodes.endDate,
        })
        .from(promoCodes)
        .leftJoin(collections, eq(promoCodes.collectionId, collections.id))
        .where(eq(promoCodes.isActive, true))
        .orderBy(desc(promoCodes.discountPercentage));

      const now = new Date();
      return rows
        .filter((row) => {
          if (!row.code) return false;
          if (row.startDate && now < row.startDate) return false;
          if (row.endDate) {
            const end = new Date(row.endDate);
            end.setHours(23, 59, 59, 999);
            if (now > end) return false;
          }
          return true;
        })
        .map((row) => ({
          id: row.id,
          code: row.code,
          discountPercentage: Number(row.discountPercentage) || 0,
          collectionName: row.collectionName,
          collectionSlug: row.collectionSlug,
          startDate: row.startDate ? row.startDate.toISOString() : null,
          endDate: row.endDate ? row.endDate.toISOString() : null,
        }));
    } catch (err) {
      console.error("getActivePromoCodes failed:", err);
      return [];
    }
  },
  ["active-promo-codes"],
  { revalidate: 300, tags: ["catalog", "pricing"] }
);

export async function getApprovedReviewsForProduct(
  productId: string
): Promise<{ reviews: ReviewView[]; count: number; average: number }> {
  try {
    const db = getDb();
    const rows = await db
      .select({
        id: reviews.id,
        userName: reviews.userName,
        rating: reviews.rating,
        reviewText: reviews.reviewText,
        isVerifiedPurchase: reviews.isVerifiedPurchase,
        createdAt: reviews.createdAt,
      })
      .from(reviews)
      .where(and(eq(reviews.productId, productId), eq(reviews.isApproved, true)))
      .orderBy(desc(reviews.createdAt));

    const count = rows.length;
    const average =
      count > 0
        ? Math.round(
            (rows.reduce((sum, r) => sum + r.rating, 0) / count) * 10
          ) / 10
        : 0;

    return {
      reviews: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
      })),
      count,
      average,
    };
  } catch {
    return { reviews: [], count: 0, average: 0 };
  }
}
