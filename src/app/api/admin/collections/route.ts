import { asc, eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { collections } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";

const createCollectionSchema = z.object({
  name: z.string().min(2).max(120),
  slug: z.string().min(2).max(120),
  description: z.string().max(500).optional(),
  coverImageUrl: z.string().nullable().optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const rows = await db
    .select()
    .from(collections)
    .orderBy(asc(collections.sortOrder), asc(collections.name));
  return NextResponse.json({ collections: rows });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = createCollectionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid collection." }, { status: 400 });
    }

    const db = getDb();
    const [created] = await db
      .insert(collections)
      .values({
        name: parsed.data.name.trim(),
        slug: parsed.data.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-"),
        description: parsed.data.description || null,
        coverImageUrl: parsed.data.coverImageUrl || null,
        isActive: parsed.data.isActive,
        sortOrder: parsed.data.sortOrder,
      })
      .returning();

    revalidateTag("catalog", "max");
    revalidatePath("/");
    revalidatePath("/shop");
    return NextResponse.json({ collection: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create collection (check duplicate slug)." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id." }, { status: 400 });
  }

  const db = getDb();
  await db.delete(collections).where(eq(collections.id, id));
  revalidateTag("catalog", "max");
  revalidatePath("/");
  revalidatePath("/shop");
  return NextResponse.json({ ok: true });
}
