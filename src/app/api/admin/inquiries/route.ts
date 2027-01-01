import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { contactMessages, customOrders, reviews } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const [customOrderRows, messageRows, reviewRows] = await Promise.all([
    db.select().from(customOrders).orderBy(desc(customOrders.createdAt)),
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)),
    db.select().from(reviews).orderBy(desc(reviews.createdAt)),
  ]);

  return NextResponse.json({
    customOrders: customOrderRows,
    contactMessages: messageRows,
    reviews: reviewRows,
  });
}

const patchSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("custom-order"),
    id: z.string().uuid(),
    status: z.enum(["new", "reviewing", "quoted", "confirmed", "closed"]),
  }),
  z.object({
    type: z.literal("contact"),
    id: z.string().uuid(),
    isRead: z.boolean(),
  }),
  z.object({
    type: z.literal("review"),
    id: z.string().uuid(),
    isApproved: z.boolean(),
  }),
]);

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  const db = getDb();
  if (parsed.data.type === "custom-order") {
    await db
      .update(customOrders)
      .set({ status: parsed.data.status })
      .where(eq(customOrders.id, parsed.data.id));
  } else if (parsed.data.type === "contact") {
    await db
      .update(contactMessages)
      .set({ isRead: parsed.data.isRead })
      .where(eq(contactMessages.id, parsed.data.id));
  } else {
    await db
      .update(reviews)
      .set({ isApproved: parsed.data.isApproved })
      .where(eq(reviews.id, parsed.data.id));
  }

  return NextResponse.json({ ok: true });
}
