import { NextResponse } from "next/server";
import { z } from "zod";
import { BRAND_CONFIG } from "@/config/brand";
import {
  checkoutItemInputSchema,
  computeServerCheckoutQuote,
} from "@/lib/checkout/quote";
import {
  attachProviderOrderId,
  createAtomicPendingOrder,
} from "@/lib/checkout/orders";
import {
  createCashfreeOrder,
  isCashfreeConfigured,
} from "@/lib/payments/cashfree";
import { getAuthenticatedUser } from "@/lib/supabase/admin";

const createCashfreeSchema = z.object({
  items: z.array(checkoutItemInputSchema).min(1).max(25),
  country: z.enum(["US", "CA"]),
  promoCode: z.string().max(40).nullable().optional(),
  idempotencyKey: z.string().min(8).max(120).optional(),
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email().max(180),
  customerPhone: z.string().min(6).max(24),
  notes: z.string().max(500).optional(),
  shippingAddress: z.object({
    fullName: z.string().min(2).max(120),
    line1: z.string().min(3).max(200),
    line2: z.string().max(200).optional(),
    city: z.string().min(2).max(100),
    stateOrProvince: z.string().min(2).max(100),
    postalCode: z.string().min(3).max(20),
    country: z.enum(["US", "CA"]),
    phone: z.string().max(24).optional(),
  }),
});

export async function POST(request: Request) {
  if (!isCashfreeConfigured()) {
    return NextResponse.json(
      { error: "Cashfree International checkout is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = createCashfreeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your checkout details.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const user = await getAuthenticatedUser(request);

    // Authoritative server-side recalculation (ignores any client price/total!)
    const quote = await computeServerCheckoutQuote({
      items: parsed.data.items,
      country: parsed.data.country,
      promoCode: parsed.data.promoCode,
    });

    const order = await createAtomicPendingOrder({
      quote,
      customerId: user?.id || null,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone,
      shippingAddress: parsed.data.shippingAddress,
      paymentProvider: "cashfree",
      idempotencyKey: parsed.data.idempotencyKey,
      notes: parsed.data.notes,
    });

    const cfOrder = await createCashfreeOrder({
      orderId: order.orderNumber,
      amount: Number(order.totalAmount),
      currency: order.currency,
      customerId: user?.id || `guest_${order.id.slice(0, 12)}`,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      returnUrl: `${BRAND_CONFIG.siteUrl}/order-confirmed/${order.orderNumber}`,
      notifyUrl: `${BRAND_CONFIG.siteUrl}/api/webhooks/cashfree`,
    });

    await attachProviderOrderId(order.id, cfOrder.order_id);

    return NextResponse.json({
      orderNumber: order.orderNumber,
      currency: order.currency,
      amount: Number(order.totalAmount),
      paymentSessionId: cfOrder.payment_session_id,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to initialize Cashfree order.";
    console.error("Cashfree checkout error:", err);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
