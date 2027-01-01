import { and, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { orderItems, orders } from "@/db/schema";

const trackSchema = z.object({
  orderNumber: z.string().min(4).max(40),
  email: z.string().email().max(180),
});

/**
 * Privacy-safe order tracking: requires BOTH orderNumber AND matching email.
 * Never exposes other customers' orders (fixes Bhavnagar-Ecom's USING (true) leak).
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = trackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid order number and email address." },
        { status: 400 }
      );
    }

    const db = getDb();
    const orderNumber = parsed.data.orderNumber.trim().toUpperCase();
    const email = parsed.data.email.trim().toLowerCase();

    const [order] = await db
      .select({
        id: orders.id,
        orderNumber: orders.orderNumber,
        status: orders.status,
        paymentStatus: orders.paymentStatus,
        paymentProvider: orders.paymentProvider,
        currency: orders.currency,
        totalAmount: orders.totalAmount,
        trackingNumber: orders.trackingNumber,
        courierPartner: orders.courierPartner,
        estimatedDeliveryDate: orders.estimatedDeliveryDate,
        createdAt: orders.createdAt,
        shippingCountry: orders.shippingCountry,
      })
      .from(orders)
      .where(
        and(
          eq(orders.orderNumber, orderNumber),
          sql`lower(${orders.customerEmail}) = ${email}`
        )
      )
      .limit(1);

    if (!order) {
      return NextResponse.json(
        { error: "No matching order found. Please verify your order number and email." },
        { status: 404 }
      );
    }

    const items = await db
      .select({
        id: orderItems.id,
        productName: orderItems.productName,
        quantity: orderItems.quantity,
        unitPrice: orderItems.unitPrice,
        lineTotal: orderItems.lineTotal,
        selectedKarat: orderItems.selectedKarat,
        selectedColour: orderItems.selectedColour,
        selectedSize: orderItems.selectedSize,
      })
      .from(orderItems)
      .where(eq(orderItems.orderId, order.id));

    return NextResponse.json({ order, items });
  } catch (err) {
    console.error("Order tracking error:", err);
    return NextResponse.json(
      { error: "Unable to look up order right now." },
      { status: 500 }
    );
  }
}
