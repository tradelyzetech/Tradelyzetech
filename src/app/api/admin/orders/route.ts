import { desc, eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { requireAdmin } from "@/lib/supabase/admin";
import { sendOrderStatusUpdateEmail } from "@/lib/email";

const patchOrderSchema = z.object({
  id: z.string().uuid(),
  status: z
    .enum(["pending", "confirmed", "crafting", "shipped", "delivered", "cancelled"])
    .optional(),
  trackingNumber: z.string().max(120).nullable().optional(),
  courierPartner: z.string().max(120).nullable().optional(),
  notifyCustomer: z.boolean().default(false),
});

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  const db = getDb();
  const orderRows = await db
    .select()
    .from(orders)
    .orderBy(desc(orders.createdAt));

  const itemRows = await db.select().from(orderItems);
  const itemsByOrder = new Map<string, typeof itemRows>();
  for (const item of itemRows) {
    const list = itemsByOrder.get(item.orderId) || [];
    list.push(item);
    itemsByOrder.set(item.orderId, list);
  }

  return NextResponse.json({
    orders: orderRows.map((o) => ({
      ...o,
      items: itemsByOrder.get(o.id) || [],
    })),
  });
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const parsed = patchOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
    }

    const updates: Record<string, unknown> = { updatedAt: new Date() };
    if (parsed.data.status !== undefined) updates.status = parsed.data.status;
    if (parsed.data.trackingNumber !== undefined) {
      updates.trackingNumber = parsed.data.trackingNumber;
    }
    if (parsed.data.courierPartner !== undefined) {
      updates.courierPartner = parsed.data.courierPartner;
    }

    const db = getDb();
    const [updated] = await db
      .update(orders)
      .set(updates)
      .where(eq(orders.id, parsed.data.id))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    if (parsed.data.notifyCustomer) {
      sendOrderStatusUpdateEmail(updated).catch((err) =>
        console.error("Order status email failed:", err)
      );
    }

    return NextResponse.json({ order: updated });
  } catch (err) {
    console.error("Admin order update failed:", err);
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}
