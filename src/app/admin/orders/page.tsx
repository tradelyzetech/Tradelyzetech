"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [trackingDraft, setTrackingDraft] = useState<Record<string, string>>({});

  const load = async () => {
    const res = await fetch("/api/admin/orders");
    if (res.ok) {
      const data = await res.json();
      setOrders(data.orders || []);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/orders")
      .then((r) => (r.ok ? r.json() : { orders: [] }))
      .then((d) => {
        if (active) setOrders(d.orders || []);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateOrder = async (order: AdminOrder, status: string) => {
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: order.id,
        status,
        trackingNumber: trackingDraft[order.id] ?? order.trackingNumber,
        courierPartner: "Insured Express Air",
        notifyCustomer: true,
      }),
    });
    void load();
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

  return (
    <div className="space-y-6">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Fulfillment
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Orders ({orders.length})
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="border border-border-pearl bg-pearl p-14 text-center text-sm text-muted">
          No orders yet. Once customers check out via Cashfree or PayPal, orders
          appear here with full price snapshots and PDF invoices.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="border border-border-pearl bg-pure-white p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-serif text-2xl text-ink">{o.orderNumber}</p>
                  <p className="text-xs text-muted">
                    {o.customerName} · {o.customerEmail} · {o.shippingAddress.country}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-plum-noir">
                    {formatMoney(Number(o.totalAmount), o.currency, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => downloadInvoice(o)}
                    className="inline-flex items-center gap-1.5 border border-plum-noir px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-plum-noir hover:bg-pearl"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border-pearl">
                <input
                  placeholder="Tracking number"
                  value={trackingDraft[o.id] ?? o.trackingNumber ?? ""}
                  onChange={(e) =>
                    setTrackingDraft((prev) => ({
                      ...prev,
                      [o.id]: e.target.value,
                    }))
                  }
                  className="border border-border-pearl px-3 py-2 text-xs"
                />
                <select
                  value={o.status}
                  onChange={(e) => updateOrder(o, e.target.value)}
                  className="border border-border-pearl px-3 py-2 text-xs uppercase"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="crafting">Crafting</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  {o.paymentProvider} · {o.paymentStatus}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
