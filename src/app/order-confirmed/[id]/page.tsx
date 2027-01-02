import Link from "next/link";
import { Check } from "lucide-react";
import { and, eq, or, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { getAuthenticatedUser } from "@/lib/supabase/admin";
import { BRAND_CONFIG } from "@/config/brand";
import { formatMoney } from "@/config/currency";
import { DownloadInvoiceButton } from "@/components/orders/DownloadInvoiceButton";

export const dynamic = "force-dynamic";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface OrderConfirmedPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderConfirmedPage({
  params,
}: OrderConfirmedPageProps) {
  const { id } = await params;
  const user = await getAuthenticatedUser();

  let ownedOrder: typeof orders.$inferSelect | null = null;
  let ownedItems: (typeof orderItems.$inferSelect)[] = [];

  if (user) {
    try {
      const db = getDb();
      const userEmail = (user.email || "").toLowerCase();
      const idCondition = UUID_REGEX.test(id)
        ? or(eq(orders.id, id), eq(orders.orderNumber, id))
        : eq(orders.orderNumber, id);

      const [found] = await db
        .select()
        .from(orders)
        .where(
          and(
            idCondition,
            or(
              eq(orders.customerId, user.id),
              sql`lower(${orders.customerEmail}) = ${userEmail}`
            )
          )
        )
        .limit(1);

      if (found) {
        ownedOrder = found;
        ownedItems = await db
          .select()
          .from(orderItems)
          .where(eq(orderItems.orderId, found.id));
      }
    } catch {
      ownedOrder = null;
    }
  }

  return (
    <div className="w-full bg-pure-white text-ink">
      <div className="max-w-[680px] mx-auto px-6 py-20 font-inter text-center">
        <div className="w-[60px] h-[60px] bg-pearl border border-border-pearl rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-7 h-7 text-plum-noir stroke-[2]" />
        </div>

        <h1 className="font-cormorant text-[44px] font-normal text-ink mb-2">
          Order Confirmed
        </h1>
        <p className="text-muted text-[14px] mb-2">
          Thank you for your purchase
        </p>
        <p className="text-plum-noir text-[13px] tracking-[1px] font-medium uppercase mb-3">
          ORDER #{ownedOrder?.orderNumber || id}
        </p>

        {ownedOrder?.estimatedDeliveryDate && (
          <p className="text-ink text-[13px] font-medium mb-10">
            Estimated delivery by{" "}
            {new Date(ownedOrder.estimatedDeliveryDate).toLocaleDateString(
              "en-US",
              { month: "long", day: "numeric", year: "numeric" }
            )}
          </p>
        )}

        {ownedOrder ? (
          <>
            <div className="bg-pearl border border-border-pearl p-8 mb-6 text-left mt-6">
              <p className="text-[11px] tracking-[2px] text-muted mb-4 uppercase">
                Items Ordered
              </p>
              <div className="divide-y divide-border-pearl">
                {ownedItems.map((item) => {
                  const variationDetails = [
                    item.selectedSize ? `Size: ${item.selectedSize}` : null,
                    item.selectedColour ? `Metal: ${item.selectedColour}` : null,
                    item.selectedShape
                      ? `Shape: ${
                          item.selectedShape.charAt(0).toUpperCase() +
                          item.selectedShape.slice(1)
                        }`
                      : null,
                    item.selectedKarat ? `Karat: ${item.selectedKarat}` : null,
                  ]
                    .filter(Boolean)
                    .join(" • ");

                  return (
                    <div key={item.id} className="pb-3 pt-3 first:pt-0">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex flex-col">
                          <span className="text-[14px] text-ink">
                            {item.productName}{" "}
                            {item.quantity > 1 ? `x${item.quantity}` : ""}
                          </span>
                          {variationDetails && (
                            <span className="text-[12px] text-muted mt-1">
                              {variationDetails}
                            </span>
                          )}
                          {item.engravingText && (
                            <div className="mt-2 bg-pure-white border border-plum-noir/25 text-ink px-2.5 py-1.5 rounded inline-block self-start">
                              <span className="text-[10px] font-semibold uppercase tracking-[1px] block mb-0.5 text-plum-noir">
                                Personalization
                              </span>
                              <span className="text-[12px]">
                                Font: <strong>{item.engravingFont || "Standard"}</strong> — Text:{" "}
                                <strong>&quot;{item.engravingText}&quot;</strong>
                              </span>
                            </div>
                          )}
                        </div>
                        <span className="text-[14px] text-ink font-medium shrink-0">
                          {formatMoney(
                            Number(item.lineTotal),
                            ownedOrder.currency,
                            { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-4 pt-4 border-t border-border-pearl">
                <span className="text-[14px] font-medium text-ink">
                  Total ({ownedOrder.currency})
                </span>
                <span className="text-[15px] font-semibold text-plum-noir">
                  {formatMoney(
                    Number(ownedOrder.totalAmount),
                    ownedOrder.currency,
                    { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                  )}
                </span>
              </div>
            </div>

            {ownedOrder.shippingAddress && (
              <div className="text-left mb-10">
                <p className="text-[11px] tracking-[2px] text-muted mb-2 uppercase">
                  Delivery To
                </p>
                <p className="text-[14px] text-ink leading-[1.8]">
                  {ownedOrder.shippingAddress.fullName ||
                    ownedOrder.customerName}
                  <br />
                  {ownedOrder.shippingAddress.line1}
                  {ownedOrder.shippingAddress.line2
                    ? `, ${ownedOrder.shippingAddress.line2}`
                    : ""}
                  <br />
                  {ownedOrder.shippingAddress.city},{" "}
                  {ownedOrder.shippingAddress.stateOrProvince}{" "}
                  {ownedOrder.shippingAddress.postalCode} (
                  {ownedOrder.shippingAddress.country})
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="mt-4 mb-10 max-w-md mx-auto text-[14px] text-muted leading-relaxed">
            We have registered your order reference. Once payment confirmation
            is received, your official receipt and insured shipping details will
            be sent to your email. Sign in or visit Track Order anytime for live
            updates.
          </p>
        )}

        <div className="mb-8">
          <p className="font-inter font-light text-[12px] text-muted">
            {BRAND_CONFIG.name} | Fine Lab-Grown Diamond Jewelry
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          {ownedOrder ? (
            <DownloadInvoiceButton
              invoiceData={{
                orderNumber: ownedOrder.orderNumber,
                createdAt: ownedOrder.createdAt.toISOString(),
                customerName: ownedOrder.customerName,
                customerEmail: ownedOrder.customerEmail,
                customerPhone: ownedOrder.customerPhone,
                currency: ownedOrder.currency,
                subtotal: Number(ownedOrder.preTaxSubtotal),
                discount: Number(ownedOrder.discountAmount),
                shipping: Number(ownedOrder.shippingAmount),
                tax: Number(ownedOrder.taxAmount),
                total: Number(ownedOrder.totalAmount),
                paymentProvider: ownedOrder.paymentProvider,
                paymentStatus: ownedOrder.paymentStatus,
                shippingAddress: ownedOrder.shippingAddress,
                items: ownedItems.map((i) => ({
                  productName: i.productName,
                  sku: i.sku,
                  quantity: i.quantity,
                  unitPrice: Number(i.unitPrice),
                  lineTotal: Number(i.lineTotal),
                })),
              }}
            />
          ) : (
            <Link
              href={`/track-order?order=${encodeURIComponent(id)}`}
              className="inline-block bg-pure-white text-plum-noir border border-plum-noir px-10 py-4 text-[12px] font-medium tracking-[2px] uppercase hover:bg-pearl transition-colors"
            >
              TRACK ORDER
            </Link>
          )}
          <Link
            href="/shop"
            className="inline-block bg-plum-noir text-pure-white px-10 py-4 text-[12px] font-medium tracking-[2px] uppercase hover:bg-velvet-noir transition-colors"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </div>
  );
}
