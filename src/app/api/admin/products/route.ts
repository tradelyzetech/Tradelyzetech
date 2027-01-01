import { desc, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { pricingConfig, products } from "@/db/schema";
import {
  DEFAULT_PRICING_CONFIG,
  calculateDynamicPrice,
  getDefaultProductVariant,
} from "@/lib/pricing";
import { requireAdmin } from "@/lib/supabase/admin";

const sizeWeightVariantSchema = z.object({
  size: z.string().min(1).max(40),
  netGoldWeight: z.number().min(0),
  weightGrams: z.number().min(0).optional(),
});

const diamondPriceMatrixRowSchema = z.object({
  shape: z.string().min(1).max(40),
  carat: z.string().min(1).max(40),
  diamondNetAmount: z.number().min(0),
  otherDiamondWeight: z.number().min(0).optional(),
  comparePriceUsd: z.number().min(0).nullable().optional(),
  skuSuffix: z.string().max(40).optional(),
});

const colourVariantSchema = z.object({
  name: z.string().min(1).max(60),
  hex: z.string().max(20).optional(),
  images: z.array(z.string()).optional(),
  videoUrl: z.string().nullable().optional(),
});

const productSchema = z.object({
  name: z.string().min(2).max(160),
  slug: z.string().min(2).max(160),
  sku: z.string().max(80).nullable().optional(),
  styleNumber: z.string().max(80).nullable().optional(),
  description: z.string().max(4000).nullable().optional(),
  category: z.string().min(2).max(60),
  settingStyle: z.string().max(80).nullable().optional(),
  collectionIds: z.array(z.string()).default([]),
  seoTitle: z.string().max(160).nullable().optional(),
  seoDescription: z.string().max(320).nullable().optional(),
  priceUsd: z.number().min(0).default(0),
  comparePriceUsd: z.number().min(0).nullable().optional(),
  metalType: z.string().max(60).default("Gold"),
  karat: z.string().max(30).default("14K"),
  weightGrams: z.number().min(0).default(0),
  netGoldWeight: z.number().min(0).default(0),
  otherDiamondWeight: z.number().min(0).default(0),
  diamondNetAmount: z.number().min(0).default(0),
  makingNetAmount: z.number().min(0).default(0),
  otherNetAmount: z.number().min(0).default(0),
  taxPercentage: z.number().min(0).max(100).default(0),
  stoneType: z.string().max(80).default("Lab-Grown Diamond"),
  sizeOptions: z.array(z.string()).default([]),
  colourOptions: z.array(z.string()).default([]),
  availableKarats: z.array(z.string()).default(["14K", "18K"]),
  colourVariants: z.array(colourVariantSchema).default([]),
  diamondWeightVariants: z.array(z.string()).default([]),
  sizeWeightVariants: z.array(sizeWeightVariantSchema).default([]),
  diamondPriceMatrix: z.array(diamondPriceMatrixRowSchema).default([]),
  images: z.array(z.string()).default([]),
  videoUrl: z.string().nullable().optional(),
  stockQuantity: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(products)
      .orderBy(desc(products.createdAt));
    return NextResponse.json({ products: rows });
  } catch (err) {
    console.error("Admin list products error:", err);
    return NextResponse.json({ error: "Database error." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid product data.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug = d.slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-|-$/g, "");

    const db = getDb();
    const [cfg] = await db
      .select()
      .from(pricingConfig)
      .where(eq(pricingConfig.id, 1))
      .limit(1);
    const rate999Usd = Number(cfg?.rate999Usd) || DEFAULT_PRICING_CONFIG.rate999Usd;
    const defaultTaxPct = Number(cfg?.defaultTaxPct) || 0;
    const defaultVariant = getDefaultProductVariant({
      karat: d.karat,
      availableKarats: d.availableKarats,
      sizeOptions: d.sizeOptions,
      diamondWeightVariants: d.diamondWeightVariants,
      diamondPriceMatrix: d.diamondPriceMatrix,
    });
    const calculated = calculateDynamicPrice(
      {
        priceUsd: d.priceUsd,
        comparePriceUsd: d.comparePriceUsd ?? null,
        karat: d.karat,
        netGoldWeight: d.netGoldWeight,
        diamondNetAmount: d.diamondNetAmount,
        makingNetAmount: d.makingNetAmount,
        otherNetAmount: d.otherNetAmount,
        taxPercentage: d.taxPercentage,
        sizeWeightVariants: d.sizeWeightVariants,
        diamondPriceMatrix: d.diamondPriceMatrix,
      },
      { rate999Usd, defaultTaxPct },
      defaultVariant
    );
    const syncedPriceUsd = calculated.hasLivePrice ? calculated.priceUsd : d.priceUsd;

    const [created] = await db
      .insert(products)
      .values({
        name: d.name.trim(),
        slug,
        sku: d.sku?.trim() || null,
        styleNumber: d.styleNumber?.trim() || null,
        description: d.description?.trim() || null,
        category: d.category,
        settingStyle: d.settingStyle || null,
        collectionIds: d.collectionIds,
        seoTitle: d.seoTitle?.trim() || null,
        seoDescription: d.seoDescription?.trim() || null,
        priceUsd: syncedPriceUsd.toFixed(2),
        comparePriceUsd: d.comparePriceUsd ? d.comparePriceUsd.toFixed(2) : null,
        metalType: d.metalType,
        karat: d.karat,
        weightGrams: d.weightGrams.toFixed(3),
        netGoldWeight: d.netGoldWeight.toFixed(3),
        otherDiamondWeight: d.otherDiamondWeight.toFixed(3),
        diamondNetAmount: d.diamondNetAmount.toFixed(2),
        makingNetAmount: d.makingNetAmount.toFixed(2),
        otherNetAmount: d.otherNetAmount.toFixed(2),
        taxPercentage: d.taxPercentage.toFixed(2),
        stoneType: d.stoneType,
        sizeOptions: d.sizeOptions,
        colourOptions: d.colourOptions,
        availableKarats: d.availableKarats,
        colourVariants: d.colourVariants,
        diamondWeightVariants: d.diamondWeightVariants,
        sizeWeightVariants: d.sizeWeightVariants,
        diamondPriceMatrix: d.diamondPriceMatrix,
        images: d.images,
        videoUrl: d.videoUrl || null,
        stockQuantity: d.stockQuantity,
        isFeatured: d.isFeatured,
        isActive: d.isActive,
      })
      .returning();

    revalidateTag("catalog", "max");
    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/offers");
    revalidatePath(`/shop/${created.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (err) {
    console.error("Admin create product error:", err);
    return NextResponse.json(
      { error: "Unable to create product. Ensure slug is unique." },
      { status: 400 }
    );
  }
}
