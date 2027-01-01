import { NextResponse } from "next/server";
import { verifyCashfreeWebhookSignature } from "@/lib/payments/cashfree";
import { markOrderPaid } from "@/lib/checkout/orders";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const timestamp = request.headers.get("x-webhook-timestamp") || "";
  const signature = request.headers.get("x-webhook-signature") || "";

  if (!verifyCashfreeWebhookSignature(rawBody, timestamp, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody);
    const eventType = String(event?.type || "");
    const orderNumber = event?.data?.order?.order_id;
    const paymentId = event?.data?.payment?.cf_payment_id
      ? String(event.data.payment.cf_payment_id)
      : null;

    if (eventType === "PAYMENT_SUCCESS_WEBHOOK" && orderNumber) {
      await markOrderPaid({
        orderNumberOrId: orderNumber,
        providerPaymentId: paymentId,
      });
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Cashfree webhook handling error:", err);
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
