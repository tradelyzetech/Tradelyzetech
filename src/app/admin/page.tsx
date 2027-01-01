import Link from "next/link";
import { desc, eq, lte } from "drizzle-orm";
import { getDb } from "@/db";
import {
  contactMessages,
  customOrders,
  orders,
  pricingConfig,
  products,
} from "@/db/schema";
import { formatMoney } from "@/config/currency";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const db = getDb();
  const [
    allProducts,
    lowStock,
    allOrders,
    openCustomOrders,
    unreadMessages,
    [config],
  ] = await Promise.all([
    db.select({ id: products.id }).from(products),
    db
      .select({ id: products.id, name: products.name, stockQuantity: products.stockQuantity })
      .from(products)
      .where(lte(products.stockQuantity, 5))
      .orderBy(desc(products.updatedAt))
      .limit(5),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(50),
    db.select({ id: customOrders.id }).from(customOrders).where(eq(customOrders.status, "new")),
    db.select({ id: contactMessages.id }).from(contactMessages).where(eq(contactMessages.isRead, false)),
    db.select().from(pricingConfig).where(eq(pricingConfig.id, 1)).limit(1),
  ]);

  const paidOrders = allOrders.filter((o) => o.paymentStatus === "paid");
  const usdRevenue = paidOrders
    .filter((o) => o.currency === "USD")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const cadRevenue = paidOrders
    .filter((o) => o.currency === "CAD")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  return (
    <div className="space-y-8">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Atelier Back-Office
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Dashboard Overview
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Active Catalog",
            value: String(allProducts.length),
            sub: `${lowStock.length} low-stock alerts`,
          },
          {
            label: "Paid Revenue (USD)",
            value: formatMoney(usdRevenue, "USD"),
            sub: `${paidOrders.filter((o) => o.currency === "USD").length} US orders`,
          },
          {
            label: "Paid Revenue (CAD)",
            value: formatMoney(cadRevenue, "CAD"),
            sub: `${paidOrders.filter((o) => o.currency === "CAD").length} CA orders`,
          },
          {
            label: "Pending Inquiries",
            value: String(openCustomOrders.length + unreadMessages.length),
            sub: `${openCustomOrders.length} bespoke · ${unreadMessages.length} msgs`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-border-pearl bg-pearl p-6"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              {stat.label}
            </p>
            <p className="mt-2 font-serif text-3xl text-plum-noir">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="border border-border-pearl bg-pure-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl text-ink">Live Pricing Config</h2>
            <Link
              href="/admin/gold-rate"
              className="text-xs uppercase tracking-[0.16em] text-plum-noir underline underline-offset-4"
            >
              Update Rates
            </Link>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">24K Gold Reference (USD/g)</dt>
              <dd className="font-semibold text-ink">
                ${config ? Number(config.rate999Usd).toFixed(2) : "95.00"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">USD → CAD Exchange Rate</dt>
              <dd className="font-semibold text-ink">
                {config ? Number(config.cadPerUsd).toFixed(4) : "1.3800"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Free Shipping Threshold (USD)</dt>
              <dd className="font-semibold text-ink">
                ${config ? Number(config.freeShippingThresholdUsd).toFixed(0) : "500"}
              </dd>
            </div>
          </dl>
        </section>

        <section className="border border-border-pearl bg-pure-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl text-ink">Low Stock Watch</h2>
            <Link
              href="/admin/products"
              className="text-xs uppercase tracking-[0.16em] text-plum-noir underline underline-offset-4"
            >
              Manage Stock
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-muted">All products are comfortably stocked.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {lowStock.map((item) => (
                <li key={item.id} className="flex justify-between">
                  <span className="truncate text-ink">{item.name}</span>
                  <span className="font-semibold text-plum-noir">
                    {item.stockQuantity} left
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
