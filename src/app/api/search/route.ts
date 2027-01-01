import { and, desc, eq, ilike, or } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { products } from "@/db/schema";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "").trim();

  if (query.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const pattern = `%${query}%`;

  try {
    const db = getDb();
    const rows = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        category: products.category,
        sku: products.sku,
        priceUsd: products.priceUsd,
        images: products.images,
      })
      .from(products)
      .where(
        and(
          eq(products.isActive, true),
          or(
            ilike(products.name, pattern),
            ilike(products.category, pattern),
            ilike(products.sku, pattern),
            ilike(products.settingStyle, pattern)
          )
        )
      )
      .orderBy(desc(products.isFeatured), desc(products.createdAt))
      .limit(8);

    const results = rows.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      category: row.category,
      sku: row.sku,
      priceUsd: Number(row.priceUsd) || 0,
      imageUrl: row.images[0] || null,
    }));

    return NextResponse.json({ results });
  } catch (err) {
    console.error("Search query failed:", err);
    return NextResponse.json({ error: "Search unavailable." }, { status: 500 });
  }
}
