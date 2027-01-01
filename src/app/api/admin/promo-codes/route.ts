import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { promoCodes } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";

const createPromoSchema = z.object({
  code: z.string().min(2).max(40),
  discountPercentage: z.number().gt(0).max(100),
  maxDiscountUsd: z.number().min(0).nullable().optional(),
  minOrderUsd: z.number().min(0).default(0),
  usageLimit: z.number().int().min(1).nullable().optional(),
  showInBanner: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const rows = await db
    .select()
    .from(promoCodes)
    .orderBy(desc(promoCodes.createdAt));
  return NextResponse.json({ promoCodes: rows });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = createPromoSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid promo code." }, { status: 400 });
    }

    const db = getDb();
    const [created] = await db
      .insert(promoCodes)
      .values({
        code: parsed.data.code.trim().toUpperCase(),
        discountPercentage: parsed.data.discountPercentage.toFixed(2),
        maxDiscountUsd: parsed.data.maxDiscountUsd
          ? parsed.data.maxDiscountUsd.toFixed(2)
          : null,
        minOrderUsd: parsed.data.minOrderUsd.toFixed(2),
        usageLimit: parsed.data.usageLimit ?? null,
        showInBanner: parsed.data.showInBanner,
        isActive: parsed.data.isActive,
      })
      .returning();

    return NextResponse.json({ promoCode: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create promo code (may already exist)." },
      { status: 400 }
    );
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = z
    .object({ id: z.string().uuid(), isActive: z.boolean() })
    .safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  const db = getDb();
  const [updated] = await db
    .update(promoCodes)
    .set({ isActive: parsed.data.isActive })
    .where(eq(promoCodes.id, parsed.data.id))
    .returning();
  return NextResponse.json({ promoCode: updated });
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const db = getDb();
  await db.delete(promoCodes).where(eq(promoCodes.id, id));
  return NextResponse.json({ ok: true });
}
