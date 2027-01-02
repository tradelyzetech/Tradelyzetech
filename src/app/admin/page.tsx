import Link from "next/link";
import { desc, eq, lte } from "drizzle-orm";
import { Plus, TrendingUp, ShoppingBag, MessageSquare, ArrowRight } from "lucide-react";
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
    db.select({ id: products.id, isActive: products.isActive }).from(products),
    db
      .select({
        id: products.id,
        name: products.name,
        sku: products.sku,
        stockQuantity: products.stockQuantity,
      })
      .from(products)
      .where(lte(products.stockQuantity, 5))
      .orderBy(desc(products.updatedAt))
      .limit(5),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(50),
    db
      .select({ id: customOrders.id })
      .from(customOrders)
      .where(eq(customOrders.status, "new")),
    db
      .select({ id: contactMessages.id })
      .from(contactMessages)
      .where(eq(contactMessages.isRead, false)),
    db.select().from(pricingConfig).where(eq(pricingConfig.id, 1)).limit(1),
  ]);

  const activeCount = allProducts.filter((p) => p.isActive).length;
  const paidOrders = allOrders.filter((o) => o.paymentStatus === "paid");
  const usdRevenue = paidOrders
    .filter((o) => o.currency === "USD")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const cadRevenue = paidOrders
    .filter((o) => o.currency === "CAD")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const recentOrders = allOrders.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Overview
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Monitor live catalog health, North American revenue, and client care.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 rounded bg-plum-noir px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-sm transition-colors hover:bg-velvet-noir"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Product
          </Link>
          <Link
            href="/admin/gold-rate"
            className="inline-flex items-center gap-2 rounded border border-border-pearl bg-pure-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-ink transition-colors hover:border-plum-noir hover:text-plum-noir"
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Update Rates
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Active Catalog",
            value: String(activeCount),
            sub: `${allProducts.length} total · ${lowStock.length} low stock`,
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
            className="rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              {stat.label}
            </p>
            <p className="mt-2.5 font-serif text-3xl font-normal text-plum-noir">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[12px] text-muted">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            href: "/admin/orders",
            title: "Manage Orders",
            desc: `${allOrders.length} recorded transactions`,
            icon: ShoppingBag,
          },
          {
            href: "/admin/gold-rate",
            title: "Gold & FX Rates",
            desc: `24K $${config ? Number(config.rate999Usd).toFixed(2) : "95.00"}/g`,
            icon: TrendingUp,
          },
          {
            href: "/admin/inquiries",
            title: "Client Inquiries",
            desc: `${openCustomOrders.length + unreadMessages.length} waiting for review`,
            icon: MessageSquare,
          },
        ].map(({ href, title, desc, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between rounded-lg border border-border-pearl bg-pure-white p-5 shadow-sm transition-all hover:border-plum-noir"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pearl text-plum-noir">
                <Icon className="h-4 w-4 stroke-[1.6]" />
              </div>
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[1.2px] text-ink">
                  {title}
                </p>
                <p className="mt-0.5 text-[12px] text-muted">{desc}</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-plum-noir" />
          </Link>
        ))}
      </div>

      {/* Operational Panels */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-border-pearl pb-3">
            <h2 className="font-serif text-[22px] uppercase tracking-wide text-ink">
              Live Pricing Config
            </h2>
            <Link
              href="/admin/gold-rate"
              className="text-[11px] font-semibold uppercase tracking-[1.4px] text-plum-noir underline underline-offset-4 hover:text-velvet-noir"
            >
              Update Rates
            </Link>
          </div>
          <dl className="divide-y divide-border-pearl text-[13px]">
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">24K Gold Reference (USD/g)</dt>
              <dd className="font-semibold text-ink">
                ${config ? Number(config.rate999Usd).toFixed(2) : "95.00"}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">USD → CAD Exchange Rate</dt>
              <dd className="font-semibold text-ink">
                {config ? Number(config.cadPerUsd).toFixed(4) : "1.3800"}
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">Default Tax Rate</dt>
              <dd className="font-semibold text-ink">
                {config ? Number(config.defaultTaxPct).toFixed(2) : "0.00"}%
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="text-muted">Free Shipping Threshold (USD)</dt>
              <dd className="font-semibold text-ink">
                ${config ? Number(config.freeShippingThresholdUsd).toFixed(0) : "500"}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between border-b border-border-pearl pb-3">
            <h2 className="font-serif text-[22px] uppercase tracking-wide text-ink">
              Low Stock Watch
            </h2>
            <Link
              href="/admin/products"
              className="text-[11px] font-semibold uppercase tracking-[1.4px] text-plum-noir underline underline-offset-4 hover:text-velvet-noir"
            >
              Manage Stock
            </Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="py-6 text-center text-[13px] font-light text-muted">
              All products are comfortably stocked.
            </p>
          ) : (
            <ul className="divide-y divide-border-pearl text-[13px]">
              {lowStock.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <Link
                    href={`/admin/products/edit/${item.id}`}
                    className="min-w-0 flex-1 truncate font-medium text-ink hover:text-plum-noir"
                  >
                    {item.name}
                    {item.sku ? (
                      <span className="ml-2 font-mono text-[11px] font-normal text-muted">
                        {item.sku}
                      </span>
                    ) : null}
                  </Link>
                  <span className="shrink-0 rounded-full bg-plum-noir px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pure-white">
                    {item.stockQuantity === 0
                      ? "Out of Stock"
                      : `${item.stockQuantity} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Recent Orders */}
      <section className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
        <div className="flex items-center justify-between border-b border-border-pearl px-6 py-4">
          <h2 className="font-serif text-[22px] uppercase tracking-wide text-ink">
            Recent Orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-[11px] font-semibold uppercase tracking-[1.4px] text-plum-noir underline underline-offset-4 hover:text-velvet-noir"
          >
            View All
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="px-6 py-10 text-center text-[13px] font-light text-muted">
            No orders yet. Completed Cashfree International and PayPal orders
            will appear here automatically.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-[13px]">
              <thead className="border-b border-border-pearl bg-pearl/50 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-6 py-3.5">Order #</th>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-pearl">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-pearl/30">
                    <td className="px-6 py-3.5 font-mono text-[12px] font-medium text-ink">
                      {o.orderNumber}
                    </td>
                    <td className="px-6 py-3.5 text-ink">
                      {o.customerName}
                      <span className="ml-2 text-[11px] text-muted">
                        {o.customerEmail}
                      </span>
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="rounded-full border border-border-pearl bg-pearl px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-plum-noir">
                        {o.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-right font-medium text-plum-noir">
                      {formatMoney(
                        Number(o.totalAmount),
                        o.currency === "CAD" ? "CAD" : "USD",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
