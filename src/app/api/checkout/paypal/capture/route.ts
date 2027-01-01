import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { orders } from "@/db/schema";
import { capturePayPalOrder, isPayPalConfigured } from "@/lib/payments/paypal";
import { markOrderPaid } from "@/lib/checkout/orders";

const captureSchema = z.object({
  paypalOrderId: z.string().min(4).max(100),
});

export async function POST(request: Request) {
  if (!isPayPalConfigured()) {
    return NextResponse.json(
      { error: "PayPal is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = captureSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid PayPal order ID." }, { status: 400 });
    }

    const db = getDb();
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.providerOrderId, parsed.data.paypalOrderId))
      .limit(1);

    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    if (order.paymentStatus === "paid") {
      return NextResponse.json({ ok: true, orderNumber: order.orderNumber });
    }

    const capture = await capturePayPalOrder(parsed.data.paypalOrderId);
    if (capture.status !== "COMPLETED") {
      return NextResponse.json(
        { error: `Payment not completed (status: ${capture.status}).` },
        { status: 400 }
      );
    }

    const expected = Number(order.totalAmount);
    if (capture.amount !== null && Math.abs(capture.amount - expected) > 0.01) {
      return NextResponse.json(
        { error: "Captured amount mismatch." },
        { status: 400 }
      );
    }

    await markOrderPaid({
      orderNumberOrId: order.id,
      providerPaymentId: capture.captureId,
    });

    return NextResponse.json({ ok: true, orderNumber: order.orderNumber });
  } catch (err) {
    console.error("PayPal capture route error:", err);
    return NextResponse.json(
      { error: "Unable to capture PayPal payment." },
      { status: 500 }
    );
  }
}
