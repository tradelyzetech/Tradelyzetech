import { asc, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { settingStyles } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";

const styleSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(100),
  isVisible: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const rows = await db
    .select()
    .from(settingStyles)
    .orderBy(asc(settingStyles.sortOrder), asc(settingStyles.name));
  return NextResponse.json({ settingStyles: rows });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = styleSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid setting style." }, { status: 400 });
    }
    const db = getDb();
    const [created] = await db
      .insert(settingStyles)
      .values({
        name: parsed.data.name.trim(),
        slug: parsed.data.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
        isVisible: parsed.data.isVisible,
        sortOrder: parsed.data.sortOrder,
      })
      .returning();
    revalidateTag("catalog", "max");
    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ settingStyle: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create setting style." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = z
    .object({ id: z.string().uuid(), isVisible: z.boolean() })
    .safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }
  const db = getDb();
  const [updated] = await db
    .update(settingStyles)
    .set({ isVisible: parsed.data.isVisible, updatedAt: new Date() })
    .where(eq(settingStyles.id, parsed.data.id))
    .returning();
  revalidateTag("catalog", "max");
  revalidatePath("/");
  return NextResponse.json({ settingStyle: updated });
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  const db = getDb();
  await db.delete(settingStyles).where(eq(settingStyles.id, id));
  revalidateTag("catalog", "max");
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
