import { eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { pricingConfig } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";

const rateSchema = z.object({
  rate999Usd: z.number().positive(),
  cadPerUsd: z.number().positive(),
  defaultTaxPct: z.number().min(0).max(100),
  freeShippingThresholdUsd: z.number().min(0),
  usShippingFeeUsd: z.number().min(0),
  caShippingFeeUsd: z.number().min(0),
});

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const [row] = await db
    .select()
    .from(pricingConfig)
    .where(eq(pricingConfig.id, 1))
    .limit(1);

  return NextResponse.json({ pricingConfig: row || null });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = rateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid rate values.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const db = getDb();
    const [updated] = await db
      .insert(pricingConfig)
      .values({
        id: 1,
        rate999Usd: d.rate999Usd.toFixed(2),
        cadPerUsd: d.cadPerUsd.toFixed(4),
        defaultTaxPct: d.defaultTaxPct.toFixed(2),
        freeShippingThresholdUsd: d.freeShippingThresholdUsd.toFixed(2),
        usShippingFeeUsd: d.usShippingFeeUsd.toFixed(2),
        caShippingFeeUsd: d.caShippingFeeUsd.toFixed(2),
        updatedBy: auth.admin.email,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: pricingConfig.id,
        set: {
          rate999Usd: d.rate999Usd.toFixed(2),
          cadPerUsd: d.cadPerUsd.toFixed(4),
          defaultTaxPct: d.defaultTaxPct.toFixed(2),
          freeShippingThresholdUsd: d.freeShippingThresholdUsd.toFixed(2),
          usShippingFeeUsd: d.usShippingFeeUsd.toFixed(2),
          caShippingFeeUsd: d.caShippingFeeUsd.toFixed(2),
          updatedBy: auth.admin.email,
          updatedAt: new Date(),
        },
      })
      .returning();

    // Immediately bust storefront ISR caches so live prices refresh everywhere!
    revalidateTag("pricing", "max");
    revalidateTag("catalog", "max");
    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/offers");
    revalidatePath("/shop/[slug]", "page");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ pricingConfig: updated });
  } catch (err) {
    console.error("Admin gold rate update error:", err);
    return NextResponse.json({ error: "Unable to update rates." }, { status: 500 });
  }
}
