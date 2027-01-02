import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq, inArray, or, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { BRAND_CONFIG } from "@/config/brand";
import { getAuthenticatedUser } from "@/lib/supabase/admin";
import AccountClient, {
  type AccountOrder,
  type AccountOrderItem,
} from "@/components/account/AccountClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `My Account | ${BRAND_CONFIG.name}`,
  description: `View your order history, download invoices, and manage your ${BRAND_CONFIG.name} client account.`,
};

export default async function AccountPage() {
  const user = await getAuthenticatedUser();

  if (!user) {
    return (
      <div className="w-full min-h-[70svh] bg-pearl flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-pure-white p-8 sm:p-10 border border-border-pearl shadow-sm text-center">
          <p className="font-inter text-[11px] uppercase tracking-[0.24em] text-muted">
            Client Portal
          </p>
          <h1 className="mt-2 font-cormorant text-[38px] font-normal text-ink">
            Your Account
          </h1>
          <p className="mt-3 font-inter text-sm text-muted leading-relaxed">
            Sign in to view your order history, download invoices, track insured
            shipments, and manage saved favorites.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/account/login"
              className="flex-1 whitespace-nowrap bg-plum-noir px-6 py-3.5 text-xs font-inter font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/account/register"
              className="flex-1 whitespace-nowrap border border-plum-noir px-6 py-3.5 text-xs font-inter font-medium uppercase tracking-[0.2em] text-plum-noir hover:bg-pearl transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const db = getDb();
  const userEmail = (user.email || "").toLowerCase();
  const myOrders = await db
    .select()
    .from(orders)
    .where(
      or(
        eq(orders.customerId, user.id),
        sql`lower(${orders.customerEmail}) = ${userEmail}`
      )
    )
    .orderBy(desc(orders.createdAt));

  const orderIds = myOrders.map((o) => o.id);
  const allItems =
    orderIds.length > 0
      ? await db
          .select()
          .from(orderItems)
          .where(inArray(orderItems.orderId, orderIds))
      : [];

  const itemsByOrder = new Map<string, AccountOrderItem[]>();
  for (const row of allItems) {
    const list = itemsByOrder.get(row.orderId) || [];
    list.push({
      id: row.id,
      productName: row.productName,
      sku: row.sku,
      quantity: row.quantity,
      unitPrice: Number(row.unitPrice),
      lineTotal: Number(row.lineTotal),
      selectedSize: row.selectedSize,
      selectedColour: row.selectedColour,
      selectedShape: row.selectedShape,
      selectedKarat: row.selectedKarat,
      engravingText: row.engravingText,
      engravingFont: row.engravingFont,
    });
    itemsByOrder.set(row.orderId, list);
  }

  const formattedOrders: AccountOrder[] = myOrders.map((o) => ({
    id: o.id,
    orderNumber: o.orderNumber,
    status: o.status,
    paymentStatus: o.paymentStatus,
    paymentProvider: o.paymentProvider,
    currency: o.currency,
    subtotal: Number(o.preTaxSubtotal),
    discount: Number(o.discountAmount),
    shipping: Number(o.shippingAmount),
    tax: Number(o.taxAmount),
    total: Number(o.totalAmount),
    createdAt: o.createdAt.toISOString(),
    estimatedDeliveryDate: o.estimatedDeliveryDate
      ? o.estimatedDeliveryDate.toISOString()
      : null,
    customerName: o.customerName,
    customerEmail: o.customerEmail,
    customerPhone: o.customerPhone,
    shippingAddress: o.shippingAddress,
    items: itemsByOrder.get(o.id) || [],
  }));

  const fullName =
    (typeof user.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name) ||
    user.email?.split("@")[0] ||
    "Valued Collector";

  return (
    <AccountClient
      fullName={fullName}
      email={user.email || ""}
      orders={formattedOrders}
    />
  );
}
