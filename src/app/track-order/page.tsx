"use client";

import { useState } from "react";
import { PackageCheck, Truck } from "lucide-react";
import { formatMoney, type SupportedCurrency } from "@/config/currency";

interface TrackedOrder {
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentProvider: string;
  currency: SupportedCurrency;
  totalAmount: string;
  trackingNumber: string | null;
  courierPartner: string | null;
  createdAt: string;
  shippingCountry: string;
}

interface TrackedItem {
  id: string;
  productName: string;
  quantity: number;
  lineTotal: string;
  selectedKarat: string | null;
  selectedColour: string | null;
  selectedSize: string | null;
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    order: TrackedOrder;
    items: TrackedItem[];
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Order not found.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Unable to check order status right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16">
      <div className="text-center mb-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
          Order Lookup
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-ink">
          Track Your Order
        </h1>
        <p className="mt-3 text-sm text-muted">
          Enter your order number and checkout email to view real-time crafting
          and insured shipping status.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-border-pearl bg-pearl p-6 sm:p-8 space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            required
            placeholder="Order Number (e.g. TLZ-270101-ABCDE)"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm uppercase focus:border-plum-noir focus:outline-none"
          />
          <input
            required
            type="email"
            placeholder="Checkout Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-plum-noir py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors disabled:opacity-50"
        >
          {loading ? "Locating Order..." : "Track Order"}
        </button>
        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
      </form>

      {result ? (
        <div className="mt-10 border border-border-pearl bg-pure-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-pearl pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Order {result.order.orderNumber}
              </p>
              <p className="mt-1 font-serif text-2xl text-ink capitalize">
                Status: {result.order.status}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-plum-noir px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-pure-white">
              <PackageCheck className="h-3.5 w-3.5" />
              Payment: {result.order.paymentStatus}
            </span>
          </div>

          {result.order.trackingNumber ? (
            <div className="flex items-center gap-3 bg-pearl p-4 text-sm text-ink">
              <Truck className="h-5 w-5 text-plum-noir shrink-0" />
              <span>
                Tracking: <strong>{result.order.trackingNumber}</strong>
                {result.order.courierPartner
                  ? ` (${result.order.courierPartner})`
                  : ""}
              </span>
            </div>
          ) : null}

          <ul className="space-y-3 text-sm">
            {result.items.map((item) => (
              <li
                key={item.id}
                className="flex justify-between border-b border-border-pearl pb-3 last:border-b-0"
              >
                <div>
                  <p className="font-medium text-ink">{item.productName}</p>
                  <p className="text-xs text-muted">
                    Qty {item.quantity}{" "}
                    {[item.selectedKarat, item.selectedColour, item.selectedSize]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <span className="font-medium text-plum-noir">
                  {formatMoney(Number(item.lineTotal), result.order.currency, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex justify-between border-t border-border-pearl pt-4 font-semibold text-plum-noir">
            <span>Total ({result.order.currency})</span>
            <span>
              {formatMoney(
                Number(result.order.totalAmount),
                result.order.currency,
                { minimumFractionDigits: 2, maximumFractionDigits: 2 }
              )}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
