"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Download, MessageCircle, Save } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { formatMoney, type SupportedCurrency } from "@/config/currency";
import { generateInvoicePdf } from "@/lib/invoice";

interface AdminOrderItem {
  id: string;
  productName: string;
  sku: string | null;
  quantity: number;
  unitPrice: string;
  lineTotal: string;
}

interface AdminOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  currency: SupportedCurrency;
  preTaxSubtotal: string;
  discountAmount: string;
  shippingAmount: string;
  taxAmount: string;
  totalAmount: string;
  paymentProvider: string;
  paymentStatus: string;
  status: string;
  trackingNumber: string | null;
  courierPartner: string | null;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    stateOrProvince: string;
    postalCode: string;
    country: string;
  };
  items: AdminOrderItem[];
}

function getStatusBadgeClass(status: string) {
  switch (status.toLowerCase()) {
    case "confirmed":
    case "delivered":
      return "bg-plum-noir text-pure-white";
    case "shipped":
    case "crafting":
      return "border border-plum-noir bg-pure-white text-plum-noir";
    case "cancelled":
      return "border border-border-pearl bg-pearl text-muted line-through";
    default:
      return "border border-border-pearl bg-pearl text-ink";
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [trackingDraft, setTrackingDraft] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/orders")
      .then((r) => (r.ok ? r.json() : { orders: [] }))
      .then((d) => {
        if (active) setOrders(d.orders || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const updateOrder = async (order: AdminOrder, status: string) => {
    setSavingId(order.id);
    try {
      await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: order.id,
          status,
          trackingNumber: trackingDraft[order.id] ?? order.trackingNumber,
          courierPartner: order.courierPartner || "Insured Express Air",
          notifyCustomer: true,
        }),
      });
      await load();
    } finally {
      setSavingId(null);
    }
  };

  const downloadInvoice = (order: AdminOrder) => {
    const doc = generateInvoicePdf({
      orderNumber: order.orderNumber,
      createdAt: order.createdAt,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      currency: order.currency,
      subtotal: Number(order.preTaxSubtotal),
      discount: Number(order.discountAmount),
      shipping: Number(order.shippingAmount),
      tax: Number(order.taxAmount),
      total: Number(order.totalAmount),
      paymentProvider: order.paymentProvider,
      paymentStatus: order.paymentStatus,
      shippingAddress: order.shippingAddress,
      items: order.items.map((i) => ({
        productName: i.productName,
        sku: i.sku,
        quantity: i.quantity,
        unitPrice: Number(i.unitPrice),
        lineTotal: Number(i.lineTotal),
      })),
    });
    doc.save(`${order.orderNumber}.pdf`);
  };

  const buildWhatsAppUrl = (order: AdminOrder) => {
    const phone = order.customerPhone.replace(/\D/g, "");
    if (!phone) return null;
    const itemLines = order.items
      .map((item, idx) => `${idx + 1}. ${item.productName} ×${item.quantity}`)
      .join("\n");
    const msg = `Hello ${order.customerName}, thank you for your order with ${BRAND_CONFIG.name}.\n\nOrder Number: ${order.orderNumber}\n${itemLines}\n\nTotal: ${formatMoney(Number(order.totalAmount), order.currency, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nStatus: ${order.status}\n\nWe will keep you updated as your piece is crafted and dispatched.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Orders
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Track North American transactions, fulfillment status, tracking, and
            PDF invoices.
          </p>
        </div>
        {!loading && orders.length > 0 ? (
          <div className="rounded border border-border-pearl bg-pure-white px-4 py-2 text-[12px] font-semibold uppercase tracking-wider text-plum-noir">
            {orders.length} {orders.length === 1 ? "order" : "orders"} total
          </div>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
        {loading ? (
          <div className="space-y-4 p-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded bg-pearl" />
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl/50">
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Order #
                  </th>
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Customer
                  </th>
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Date
                  </th>
                  <th className="p-5 text-right text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Total
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Payment
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Status
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-pearl text-[13px] text-ink">
                {orders.map((o) => {
                  const isExpanded = expandedIds.has(o.id);
                  const waUrl = buildWhatsAppUrl(o);
                  return (
                    <React.Fragment key={o.id}>
                      <tr className="transition-colors hover:bg-pearl/35">
                        <td className="p-5">
                          <button
                            type="button"
                            onClick={() => toggleExpand(o.id)}
                            className="group flex items-center gap-1.5 text-left"
                          >
                            <span className="font-mono text-[12px] font-semibold text-ink group-hover:text-plum-noir">
                              {o.orderNumber}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4 text-plum-noir" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-muted group-hover:text-plum-noir" />
                            )}
                          </button>
                          <span className="mt-0.5 block text-[10px] uppercase tracking-wider text-muted">
                            {o.shippingAddress.country} · {o.items.length}{" "}
                            {o.items.length === 1 ? "item" : "items"}
                          </span>
                        </td>
                        <td className="p-5">
                          <div className="font-medium text-ink">
                            {o.customerName}
                          </div>
                          <div className="text-[11px] text-muted">
                            {o.customerEmail}
                          </div>
                        </td>
                        <td className="whitespace-nowrap p-5 text-[12px] text-muted">
                          {new Date(o.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                        <td className="whitespace-nowrap p-5 text-right text-[14px] font-semibold text-plum-noir">
                          {formatMoney(Number(o.totalAmount), o.currency, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td className="p-5 text-center">
                          <div className="text-[12px] font-medium uppercase text-ink">
                            {o.paymentProvider}
                          </div>
                          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-muted">
                            {o.paymentStatus}
                          </div>
                        </td>
                        <td className="p-5 text-center">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${getStatusBadgeClass(
                              o.status
                            )}`}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td className="p-5">
                          <div className="flex flex-col items-center gap-2">
                            <select
                              value={o.status}
                              disabled={savingId === o.id}
                              onChange={(e) => updateOrder(o, e.target.value)}
                              className="w-[120px] cursor-pointer rounded border border-border-pearl bg-pure-white px-2.5 py-1.5 text-[11px] uppercase text-ink focus:border-plum-noir focus:outline-none"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="crafting">Crafting</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => downloadInvoice(o)}
                                className="inline-flex items-center gap-1 rounded border border-plum-noir px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-plum-noir transition-colors hover:bg-pearl"
                              >
                                <Download className="h-3 w-3" />
                                PDF
                              </button>
                              {waUrl ? (
                                <a
                                  href={waUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded bg-plum-noir px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-pure-white transition-colors hover:bg-velvet-noir"
                                >
                                  <MessageCircle className="h-3 w-3" />
                                  Msg
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </td>
                      </tr>

                      {isExpanded ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="border-b border-border-pearl bg-pearl/50 p-6"
                          >
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
                              <div className="space-y-3">
                                <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">
                                  Order Line Items
                                </p>
                                <div className="space-y-2">
                                  {o.items.map((item) => (
                                    <div
                                      key={item.id}
                                      className="flex items-center justify-between rounded border border-border-pearl bg-pure-white px-4 py-3 text-[13px]"
                                    >
                                      <div>
                                        <p className="font-medium text-ink">
                                          {item.productName}
                                        </p>
                                        {item.sku ? (
                                          <p className="font-mono text-[11px] text-muted">
                                            SKU: {item.sku}
                                          </p>
                                        ) : null}
                                      </div>
                                      <p className="whitespace-nowrap font-medium text-plum-noir">
                                        {item.quantity} ×{" "}
                                        {formatMoney(
                                          Number(item.unitPrice),
                                          o.currency,
                                          {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                          }
                                        )}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div className="space-y-4 rounded border border-border-pearl bg-pure-white p-4">
                                <div>
                                  <p className="text-[10px] font-semibold uppercase tracking-[1.4px] text-muted">
                                    Shipping Address
                                  </p>
                                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink">
                                    {o.shippingAddress.line1}
                                    {o.shippingAddress.line2
                                      ? `, ${o.shippingAddress.line2}`
                                      : ""}
                                    <br />
                                    {o.shippingAddress.city},{" "}
                                    {o.shippingAddress.stateOrProvince}{" "}
                                    {o.shippingAddress.postalCode}
                                    <br />
                                    {o.shippingAddress.country}
                                  </p>
                                </div>
                                <div className="border-t border-border-pearl pt-3">
                                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[1.4px] text-muted">
                                    Tracking Number
                                  </label>
                                  <div className="flex gap-2">
                                    <input
                                      placeholder="AWB / Tracking ID"
                                      value={
                                        trackingDraft[o.id] ??
                                        o.trackingNumber ??
                                        ""
                                      }
                                      onChange={(e) =>
                                        setTrackingDraft((prev) => ({
                                          ...prev,
                                          [o.id]: e.target.value,
                                        }))
                                      }
                                      className="min-w-0 flex-1 rounded border border-border-pearl bg-pearl/40 px-2.5 py-1.5 text-[12px] focus:border-plum-noir focus:bg-pure-white focus:outline-none"
                                    />
                                    <button
                                      type="button"
                                      disabled={savingId === o.id}
                                      onClick={() => updateOrder(o, o.status)}
                                      className="inline-flex shrink-0 items-center gap-1 rounded bg-plum-noir px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-pure-white hover:bg-velvet-noir disabled:opacity-50"
                                    >
                                      <Save className="h-3 w-3" />
                                      Save
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
            <h3 className="mb-2 font-serif text-[24px] font-normal uppercase text-ink">
              No Orders Found
            </h3>
            <p className="max-w-[420px] text-[14px] font-light leading-relaxed text-muted">
              Once customers check out via Cashfree International or PayPal
              Business, orders appear here with full price snapshots, tracking,
              and downloadable PDF invoices.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
