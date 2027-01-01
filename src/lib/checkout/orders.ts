import { and, eq, gte, isNull, lt, or, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { orderItems, orders, products, promoCodes, type Order } from "@/db/schema";
import type { ShippingAddress } from "@/db/schema/types";
import type { CheckoutQuoteResult } from "./quote";
import { sendOrderConfirmationEmails } from "@/lib/email";

function generateOrderNumber(): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `TLZ-${datePart}-${rand}`;
}

export interface CreatePendingOrderParams {
  quote: CheckoutQuoteResult;
  customerId: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  paymentProvider: "cashfree" | "paypal";
  idempotencyKey?: string | null;
  notes?: string | null;
}

/**
 * Creates an order atomically inside a Postgres transaction:
 *  - Deduplicates retries via `idempotencyKey`
 *  - Atomically checks & decrements stock (`stock_quantity >= qty`)
 *  - Safely increments promo code usage count if applied
 *  - Persists normalized `order_items` with full price snapshots
 */
export async function createAtomicPendingOrder(
  params: CreatePendingOrderParams
): Promise<Order> {
  const db = getDb();

  if (params.idempotencyKey) {
    const [existing] = await db
      .select()
      .from(orders)
      .where(eq(orders.idempotencyKey, params.idempotencyKey))
      .limit(1);
    if (existing) return existing;
  }

  return await db.transaction(async (tx) => {
    // 1. Atomic stock reservation per item
    for (const line of params.quote.lines) {
      const updated = await tx
        .update(products)
        .set({
          stockQuantity: sql`${products.stockQuantity} - ${line.quantity}`,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(products.id, line.productId),
            eq(products.isActive, true),
            gte(products.stockQuantity, line.quantity)
          )
        )
        .returning({ id: products.id });

      if (updated.length === 0) {
        throw new Error(
          `Insufficient stock for "${line.productName}". Please adjust your bag.`
        );
      }
    }

    // 2. Atomic promo usage increment
    if (params.quote.promoId) {
      const promoUpdated = await tx
        .update(promoCodes)
        .set({
          usageCount: sql`${promoCodes.usageCount} + 1`,
        })
        .where(
          and(
            eq(promoCodes.id, params.quote.promoId),
            or(
              isNull(promoCodes.usageLimit),
              lt(promoCodes.usageCount, promoCodes.usageLimit)
            )
          )
        )
        .returning({ id: promoCodes.id });

      if (promoUpdated.length === 0) {
        throw new Error("Promo code usage limit has just been reached.");
      }
    }

    // 3. Insert order header
    const [order] = await tx
      .insert(orders)
      .values({
        orderNumber: generateOrderNumber(),
        idempotencyKey: params.idempotencyKey || null,
        customerId: params.customerId,
        customerName: params.customerName,
        customerEmail: params.customerEmail.trim().toLowerCase(),
        customerPhone: params.customerPhone,
        shippingCountry: params.quote.country,
        currency: params.quote.currency,
        cadPerUsdRate: params.quote.cadPerUsdRate.toFixed(4),
        goldRate999Usd: params.quote.goldRate999Usd.toFixed(2),
        preTaxSubtotal: params.quote.subtotal.toFixed(2),
        taxAmount: params.quote.tax.toFixed(2),
        shippingAmount: params.quote.shipping.toFixed(2),
        discountAmount: params.quote.discount.toFixed(2),
        totalAmount: params.quote.total.toFixed(2),
        promoCodeUsed: params.quote.promoCodeUsed,
        pricingBreakdown: params.quote.breakdown,
        paymentProvider: params.paymentProvider,
        paymentStatus: "pending",
        status: "pending",
        shippingAddress: params.shippingAddress,
        notes: params.notes || null,
      })
      .returning();

    // 4. Insert normalized order line items
    await tx.insert(orderItems).values(
      params.quote.lines.map((line) => ({
        orderId: order.id,
        productId: line.productId,
        productName: line.productName,
        productSlug: line.productSlug,
        sku: line.sku,
        imageUrl: line.imageUrl,
        quantity: line.quantity,
        unitPrice: line.unitPrice.toFixed(2),
        lineTotal: line.lineTotal.toFixed(2),
        selectedSize: line.selectedSize,
        selectedColour: line.selectedColour,
        selectedKarat: line.selectedKarat,
        selectedShape: line.selectedShape,
        selectedDiamondWeight: line.selectedDiamondWeight,
        engravingText: line.engravingText,
        engravingFont: line.engravingFont,
        priceSnapshot: line.priceSnapshot,
      }))
    );

    return order;
  });
}

export async function attachProviderOrderId(
  orderId: string,
  providerOrderId: string
): Promise<void> {
  const db = getDb();
  await db
    .update(orders)
    .set({ providerOrderId, updatedAt: new Date() })
    .where(eq(orders.id, orderId));
}

/**
 * Idempotently marks an order as paid and fires Resend confirmation emails once.
 */
export async function markOrderPaid(params: {
  orderNumberOrId: string;
  providerPaymentId?: string | null;
}): Promise<Order | null> {
  const db = getDb();
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    params.orderNumberOrId
  );

  const [updated] = await db
    .update(orders)
    .set({
      paymentStatus: "paid",
      status: "confirmed",
      providerPaymentId: params.providerPaymentId || null,
      paidAt: new Date(),
      updatedAt: new Date(),
    })
    .where(
      and(
        isUuid
          ? eq(orders.id, params.orderNumberOrId)
          : eq(orders.orderNumber, params.orderNumberOrId),
        eq(orders.paymentStatus, "pending")
      )
    )
    .returning();

  if (!updated) return null;

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, updated.id));

  sendOrderConfirmationEmails(updated, items).catch((err) =>
    console.error("Order email dispatch failed:", err)
  );

  return updated;
}
