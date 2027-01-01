import { eq } from "drizzle-orm";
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

const patchProductSchema = z.object({
  name: z.string().min(2).max(160).optional(),
  slug: z.string().min(2).max(160).optional(),
  sku: z.string().max(80).nullable().optional(),
  styleNumber: z.string().max(80).nullable().optional(),
  description: z.string().max(4000).nullable().optional(),
  category: z.string().min(2).max(60).optional(),
  settingStyle: z.string().max(80).nullable().optional(),
  collectionIds: z.array(z.string()).optional(),
  seoTitle: z.string().max(160).nullable().optional(),
  seoDescription: z.string().max(320).nullable().optional(),
  priceUsd: z.number().min(0).optional(),
  comparePriceUsd: z.number().min(0).nullable().optional(),
  karat: z.string().max(30).optional(),
  weightGrams: z.number().min(0).optional(),
  netGoldWeight: z.number().min(0).optional(),
  otherDiamondWeight: z.number().min(0).optional(),
  diamondNetAmount: z.number().min(0).optional(),
  makingNetAmount: z.number().min(0).optional(),
  otherNetAmount: z.number().min(0).optional(),
  taxPercentage: z.number().min(0).max(100).optional(),
  sizeOptions: z.array(z.string()).optional(),
  colourOptions: z.array(z.string()).optional(),
  availableKarats: z.array(z.string()).optional(),
  colourVariants: z.array(colourVariantSchema).optional(),
  diamondWeightVariants: z.array(z.string()).optional(),
  sizeWeightVariants: z.array(sizeWeightVariantSchema).optional(),
  diamondPriceMatrix: z.array(diamondPriceMatrixRowSchema).optional(),
  images: z.array(z.string()).optional(),
  videoUrl: z.string().nullable().optional(),
  stockQuantity: z.number().int().min(0).optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const db = getDb();
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  return NextResponse.json({ product });
}

export async function PATCH(request: Request, context: RouteContext) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = patchProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (d.name !== undefined) updates.name = d.name.trim();
    if (d.slug !== undefined) {
      updates.slug = d.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    }
    if (d.sku !== undefined) updates.sku = d.sku;
    if (d.styleNumber !== undefined) updates.styleNumber = d.styleNumber;
    if (d.description !== undefined) updates.description = d.description;
    if (d.category !== undefined) updates.category = d.category;
    if (d.settingStyle !== undefined) updates.settingStyle = d.settingStyle;
    if (d.collectionIds !== undefined) updates.collectionIds = d.collectionIds;
    if (d.seoTitle !== undefined) updates.seoTitle = d.seoTitle;
    if (d.seoDescription !== undefined) updates.seoDescription = d.seoDescription;
    if (d.priceUsd !== undefined) updates.priceUsd = d.priceUsd.toFixed(2);
    if (d.comparePriceUsd !== undefined) {
      updates.comparePriceUsd = d.comparePriceUsd !== null ? d.comparePriceUsd.toFixed(2) : null;
    }
    if (d.karat !== undefined) updates.karat = d.karat;
    if (d.weightGrams !== undefined) updates.weightGrams = d.weightGrams.toFixed(3);
    if (d.netGoldWeight !== undefined) updates.netGoldWeight = d.netGoldWeight.toFixed(3);
    if (d.otherDiamondWeight !== undefined) updates.otherDiamondWeight = d.otherDiamondWeight.toFixed(3);
    if (d.diamondNetAmount !== undefined) updates.diamondNetAmount = d.diamondNetAmount.toFixed(2);
    if (d.makingNetAmount !== undefined) updates.makingNetAmount = d.makingNetAmount.toFixed(2);
    if (d.otherNetAmount !== undefined) updates.otherNetAmount = d.otherNetAmount.toFixed(2);
    if (d.taxPercentage !== undefined) updates.taxPercentage = d.taxPercentage.toFixed(2);
    if (d.sizeOptions !== undefined) updates.sizeOptions = d.sizeOptions;
    if (d.colourOptions !== undefined) updates.colourOptions = d.colourOptions;
    if (d.availableKarats !== undefined) updates.availableKarats = d.availableKarats;
    if (d.colourVariants !== undefined) updates.colourVariants = d.colourVariants;
    if (d.diamondWeightVariants !== undefined) updates.diamondWeightVariants = d.diamondWeightVariants;
    if (d.sizeWeightVariants !== undefined) updates.sizeWeightVariants = d.sizeWeightVariants;
    if (d.diamondPriceMatrix !== undefined) updates.diamondPriceMatrix = d.diamondPriceMatrix;
    if (d.images !== undefined) updates.images = d.images;
    if (d.videoUrl !== undefined) updates.videoUrl = d.videoUrl;
    if (d.stockQuantity !== undefined) updates.stockQuantity = d.stockQuantity;
    if (d.isFeatured !== undefined) updates.isFeatured = d.isFeatured;
    if (d.isActive !== undefined) updates.isActive = d.isActive;

    const db = getDb();
    const [existing] = await db
      .select()
      .from(products)
      .where(eq(products.id, id))
      .limit(1);
    if (!existing) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    // Keep cached DB priceUsd synced with live dynamic calculation
    const [cfg] = await db
      .select()
      .from(pricingConfig)
      .where(eq(pricingConfig.id, 1))
      .limit(1);
    const rate999Usd = Number(cfg?.rate999Usd) || DEFAULT_PRICING_CONFIG.rate999Usd;
    const defaultTaxPct = Number(cfg?.defaultTaxPct) || 0;
    const mergedKarat = d.karat ?? existing.karat ?? "14K";
    const mergedAvailableKarats = d.availableKarats ?? existing.availableKarats;
    const mergedSizeOptions = d.sizeOptions ?? existing.sizeOptions;
    const mergedDiamondWeights = d.diamondWeightVariants ?? existing.diamondWeightVariants;
    const mergedMatrix = d.diamondPriceMatrix ?? existing.diamondPriceMatrix;
    const mergedSizeWeights = d.sizeWeightVariants ?? existing.sizeWeightVariants;
    const defaultVariant = getDefaultProductVariant({
      karat: mergedKarat,
      availableKarats: mergedAvailableKarats,
      sizeOptions: mergedSizeOptions,
      diamondWeightVariants: mergedDiamondWeights,
      diamondPriceMatrix: mergedMatrix,
    });
    const calculated = calculateDynamicPrice(
      {
        priceUsd: d.priceUsd ?? (Number(existing.priceUsd) || 0),
        comparePriceUsd:
          d.comparePriceUsd !== undefined
            ? d.comparePriceUsd
            : existing.comparePriceUsd
              ? Number(existing.comparePriceUsd)
              : null,
        karat: mergedKarat,
        netGoldWeight: d.netGoldWeight ?? (Number(existing.netGoldWeight) || 0),
        diamondNetAmount: d.diamondNetAmount ?? (Number(existing.diamondNetAmount) || 0),
        makingNetAmount: d.makingNetAmount ?? (Number(existing.makingNetAmount) || 0),
        otherNetAmount: d.otherNetAmount ?? (Number(existing.otherNetAmount) || 0),
        taxPercentage: d.taxPercentage ?? (Number(existing.taxPercentage) || 0),
        sizeWeightVariants: mergedSizeWeights,
        diamondPriceMatrix: mergedMatrix,
      },
      { rate999Usd, defaultTaxPct },
      defaultVariant
    );
    if (calculated.hasLivePrice) {
      updates.priceUsd = calculated.priceUsd.toFixed(2);
    }

    const [updated] = await db
      .update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    revalidateTag("catalog", "max");
    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/offers");
    revalidatePath(`/shop/${updated.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ product: updated });
  } catch (err) {
    console.error("Admin update product error:", err);
    return NextResponse.json({ error: "Update failed." }, { status: 400 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const db = getDb();
  const [deleted] = await db
    .delete(products)
    .where(eq(products.id, id))
    .returning({ id: products.id, slug: products.slug });

  if (!deleted) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  revalidateTag("catalog", "max");
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/offers");
  revalidatePath(`/shop/${deleted.slug}`);
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ ok: true });
}
