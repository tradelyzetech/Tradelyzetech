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
  createPayPalOrder,
  isPayPalConfigured,
} from "@/lib/payments/paypal";
import { getAuthenticatedUser } from "@/lib/supabase/admin";

const createPayPalSchema = z.object({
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
  if (!isPayPalConfigured()) {
    return NextResponse.json(
      { error: "PayPal Business checkout is not configured yet." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = createPayPalSchema.safeParse(body);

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
      paymentProvider: "paypal",
      idempotencyKey: parsed.data.idempotencyKey,
      notes: parsed.data.notes,
    });

    const ppOrder = await createPayPalOrder({
      referenceId: order.orderNumber,
      amount: Number(order.totalAmount),
      currency: order.currency,
      returnUrl: `${BRAND_CONFIG.siteUrl}/order-confirmed/${order.orderNumber}?provider=paypal`,
      cancelUrl: `${BRAND_CONFIG.siteUrl}/checkout?cancelled=true`,
    });

    await attachProviderOrderId(order.id, ppOrder.id);

    return NextResponse.json({
      orderNumber: order.orderNumber,
      paypalOrderId: ppOrder.id,
      approveUrl: ppOrder.approveUrl,
      currency: order.currency,
      amount: Number(order.totalAmount),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to initialize PayPal order.";
    console.error("PayPal checkout error:", err);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
