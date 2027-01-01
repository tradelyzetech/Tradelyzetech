import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { orders } from "@/db/schema";
import { verifyPayPalWebhookSignature } from "@/lib/payments/paypal";
import { markOrderPaid } from "@/lib/checkout/orders";

export async function POST(request: Request) {
  try {
    const webhookEvent = await request.json();

    const verified = await verifyPayPalWebhookSignature({
      authAlgo: request.headers.get("paypal-auth-algo") || "",
      certUrl: request.headers.get("paypal-cert-url") || "",
      transmissionId: request.headers.get("paypal-transmission-id") || "",
      transmissionSig: request.headers.get("paypal-transmission-sig") || "",
      transmissionTime: request.headers.get("paypal-transmission-time") || "",
      webhookEvent,
    });

    if (!verified) {
      return NextResponse.json({ error: "Invalid PayPal signature." }, { status: 401 });
    }

    const eventType = String(webhookEvent?.event_type || "");
    if (eventType === "PAYMENT.CAPTURE.COMPLETED") {
      const paypalOrderId =
        webhookEvent?.resource?.supplementary_data?.related_ids?.order_id;
      const captureId = webhookEvent?.resource?.id
        ? String(webhookEvent.resource.id)
        : null;

      if (paypalOrderId) {
        const db = getDb();
        const [order] = await db
          .select({ id: orders.id })
          .from(orders)
          .where(eq(orders.providerOrderId, paypalOrderId))
          .limit(1);

        if (order) {
          await markOrderPaid({
            orderNumberOrId: order.id,
            providerPaymentId: captureId,
          });
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("PayPal webhook error:", err);
    return NextResponse.json({ error: "Webhook error." }, { status: 500 });
  }
}
