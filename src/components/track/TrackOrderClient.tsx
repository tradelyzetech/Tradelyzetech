"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Package,
  Check,
  Truck,
  ShieldCheck,
  Search,
  Copy,
  Clock,
  ArrowRight,
  MessageCircle,
  Mail,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const DEMO_ORDER_NUMBER = "TLZ-2026-441262";

const FULFILLMENT_TIMELINE = [
  {
    step: "01",
    window: "Day 1",
    title: "Order Confirmed & Gem Match",
    detail:
      "We verify your specifications, reserve your IGI/GIA lab-grown diamond, and queue custom sizing for bench casting.",
  },
  {
    step: "02",
    window: "Days 2 – 7",
    title: "Master Setting & Solid Gold Craft",
    detail:
      "Our goldsmiths cast recycled 14K/18K gold or 950 platinum to your exact US / CA size and hand-set each prong under magnification.",
  },
  {
    step: "03",
    window: "Days 8 – 9",
    title: "10x Quality Release & Dossier Match",
    detail:
      "Finished pieces receive mirror polishing, ultrasonic finishing, and girdle laser-serial matching before velvet boxing.",
  },
  {
    step: "04",
    window: "2 – 5 Days",
    title: "Insured Express Signature Delivery",
    detail:
      "Your parcel ships insured across the USA & Canada with signature required upon arrival and discreet outer packaging for gifting.",
  },
];

const STEPS = [
  { key: "pending", label: "Order Placed" },
  { key: "crafting", label: "Atelier Crafting" },
  { key: "shipped", label: "Shipped Insured" },
  { key: "delivered", label: "Delivered" },
];

function getTimelineIndex(status: string | null | undefined): number {
  if (!status) return 0;
  const s = status.toLowerCase();
  if (s === "pending" || s === "placed") return 0;
  if (s === "confirmed" || s === "processing" || s === "crafting") return 1;
  if (s === "shipped" || s === "in_transit") return 2;
  if (s === "delivered") return 3;
  return 0;
}

interface TrackedOrder {
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentProvider: string;
  currency: "USD" | "CAD";
  totalAmount: string;
  trackingNumber: string | null;
  courierPartner: string | null;
  estimatedDeliveryDate: string | null;
  createdAt: string;
  shippingCountry: "US" | "CA";
  isSample?: boolean;
}

interface TrackedItem {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: string;
  lineTotal: string;
  selectedKarat: string | null;
  selectedColour: string | null;
  selectedSize: string | null;
}

export default function TrackOrderClient() {
  const searchParams = useSearchParams();
  const initialOrderParam = searchParams.get("order") || "";
  const initialEmailParam = searchParams.get("email") || "";

  const [orderNumber, setOrderNumber] = useState(initialOrderParam);
  const [email, setEmail] = useState(initialEmailParam);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [items, setItems] = useState<TrackedItem[]>([]);
  const [copiedTracking, setCopiedTracking] = useState(false);

  const lookupOrder = useCallback(async (rawOrder: string, rawEmail: string) => {
    const trimmedOrder = rawOrder.trim();
    const trimmedEmail = rawEmail.trim();
    if (!trimmedOrder || !trimmedEmail) {
      setErrorMsg("Please enter both your order number and email address.");
      return;
    }

    setErrorMsg("");
    setLoading(true);
    setOrder(null);
    setItems([]);

    try {
      const res = await fetch("/api/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNumber: trimmedOrder,
          email: trimmedEmail,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.order) {
        setOrder(data.order);
        setItems(Array.isArray(data.items) ? data.items : []);
      } else {
        setErrorMsg(
          data.error ||
            "No matching order found. Please verify your order number and email."
        );
      }
    } catch {
      setErrorMsg("Unable to look up order right now. Please try again.");
    } finally {
      setSearched(true);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const trimmedOrder = initialOrderParam.trim();
    const trimmedEmail = initialEmailParam.trim();
    if (!trimmedOrder || !trimmedEmail) return;

    let cancelled = false;
    const controller = new AbortController();

    fetch("/api/orders/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderNumber: trimmedOrder,
        email: trimmedEmail,
      }),
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (res.ok && data.order) {
          setOrder(data.order);
          setItems(Array.isArray(data.items) ? data.items : []);
          setErrorMsg("");
        } else {
          setOrder(null);
          setItems([]);
          setErrorMsg(
            data.error ||
              "No matching order found. Please verify your order number and email."
          );
        }
        setSearched(true);
      })
      .catch((err) => {
        if (cancelled || err?.name === "AbortError") return;
        setErrorMsg("Unable to look up order right now. Please try again.");
        setSearched(true);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [initialOrderParam, initialEmailParam]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookupOrder(orderNumber, email);
  };

  const handlePreviewSample = () => {
    setErrorMsg("");
    setOrderNumber(DEMO_ORDER_NUMBER);
    setEmail("collector@example.com");
    setOrder({
      orderNumber: DEMO_ORDER_NUMBER,
      status: "shipped",
      paymentStatus: "paid",
      paymentProvider: "paypal",
      currency: "USD",
      totalAmount: "1250.00",
      trackingNumber: "TLZ-EXP-77842910 (Illustrative Sample)",
      courierPartner: "Insured Express Courier",
      estimatedDeliveryDate: "2027-01-12T12:00:00+00:00",
      createdAt: "2027-01-02T05:00:00+00:00",
      shippingCountry: "US",
      isSample: true,
    });
    setItems([
      {
        id: "sample-item-1",
        productName: "Micro-Pavé Eternity Stackable Band",
        quantity: 1,
        unitPrice: "1250.00",
        lineTotal: "1250.00",
        selectedKarat: "14K",
        selectedColour: "White Gold",
        selectedSize: "6",
      },
    ]);
    setSearched(true);
  };

  const handleCopyTracking = (val: string) => {
    if (!val || typeof navigator === "undefined") return;
    navigator.clipboard?.writeText(val);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  const formatMoneyVal = (val: string | number, currency: "USD" | "CAD") => {
    const amount = Number(val) || 0;
    const prefix = currency === "CAD" ? "CA$" : "$";
    return `${prefix}${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatOrderDate = (dateString: string | null) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const currentStepIndex = order ? getTimelineIndex(order.status) : 0;
  const isCancelled = order && order.status?.toLowerCase() === "cancelled";

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BRAND_CONFIG.name}, I need help tracking my order${
      orderNumber ? ` (${orderNumber})` : ""
    }.`
  );

  return (
    <>
      {/* 1. Split Editorial Order Tracker Masthead */}
      <section className="w-full bg-pearl border-b border-border-pearl py-12 md:py-16 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <Package className="w-4 h-4 text-plum-noir" />
              <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir">
                Client Order Concierge
              </span>
            </div>
            <h1 className="font-cormorant font-normal text-[40px] sm:text-[52px] text-ink leading-[1.06]">
              Track Your Piece
            </h1>
            <p className="font-inter font-light text-[14px] sm:text-[15px] text-muted mt-2 max-w-xl">
              Follow your order in real time from studio crafting and IGI
              gemological verification through insured express signature
              delivery across the USA &amp; Canada.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 bg-pure-white border border-border-pearl rounded-full px-4 py-2 font-inter text-[11px] text-ink">
              <Truck className="w-3.5 h-3.5 text-plum-noir" />
              <span>Insured US &amp; CA Express</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-pure-white border border-border-pearl rounded-full px-4 py-2 font-inter text-[11px] text-ink">
              <ShieldCheck className="w-3.5 h-3.5 text-plum-noir" />
              <span>Signature Required on Arrival</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Lookup & Live Status Canvas */}
      <section className="w-full bg-pure-white py-14 md:py-20 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Privacy-Safe Lookup Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-pearl border border-border-pearl rounded-[8px] p-6 sm:p-8 shadow-[0_6px_24px_rgba(35,15,29,0.04)]">
              <form onSubmit={handleSearchSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="order-number-input"
                    className="block font-inter font-semibold text-[11px] text-ink tracking-[1.8px] uppercase mb-2"
                  >
                    Order Number
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="order-number-input"
                      type="text"
                      value={orderNumber}
                      onChange={(e) => {
                        setOrderNumber(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder={`e.g. ${DEMO_ORDER_NUMBER}`}
                      className="w-full bg-pure-white border border-border-pearl focus:border-plum-noir outline-none font-inter text-[14px] text-ink pl-10 pr-4 py-3.5 rounded-[4px]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-email-input"
                    className="block font-inter font-semibold text-[11px] text-ink tracking-[1.8px] uppercase mb-2"
                  >
                    Checkout Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="order-email-input"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg("");
                      }}
                      placeholder="name@example.com"
                      className="w-full bg-pure-white border border-border-pearl focus:border-plum-noir outline-none font-inter text-[14px] text-ink pl-10 pr-4 py-3.5 rounded-[4px]"
                      required
                    />
                  </div>
                  <p className="font-inter text-[11px] text-muted mt-1.5">
                    For your privacy, both order number and checkout email are
                    required.
                  </p>
                </div>

                {errorMsg && searched && !order && (
                  <p className="font-inter text-[12px] text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-[4px]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-plum-noir hover:bg-velvet-noir text-pure-white font-inter font-medium text-[12px] tracking-[1.8px] uppercase py-4 px-6 rounded-[2px] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-t-transparent border-current animate-spin" />
                      <span>Locating Order...</span>
                    </>
                  ) : (
                    <>
                      <span>Track Order</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-5 border-t border-border-pearl flex flex-wrap items-center justify-between gap-2">
                <span className="font-inter text-[12px] text-muted">
                  Want to see how tracking looks?
                </span>
                <button
                  type="button"
                  onClick={handlePreviewSample}
                  className="font-inter text-[12px] font-medium text-plum-noir hover:underline"
                >
                  Preview Sample ({DEMO_ORDER_NUMBER})
                </button>
              </div>
            </div>

            {/* Quick Support Note */}
            <div className="bg-pure-white border border-border-pearl rounded-[8px] p-5 flex items-start gap-3.5">
              <Clock className="w-4 h-4 text-plum-noir shrink-0 mt-0.5" />
              <div className="font-inter text-[12.5px] text-muted leading-relaxed">
                <strong className="font-medium text-ink">
                  Need an address update or signature note?
                </strong>{" "}
                Reach our concierge within 24 hours of placing your order at{" "}
                <Link
                  href="/contact"
                  className="text-plum-noir hover:underline font-medium"
                >
                  Contact Us
                </Link>
                .
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Pre-Search Timeline OR Live Order Status */}
          <div className="lg:col-span-7">
            {/* STATE A — Pre-Search Transparency Guide */}
            {!searched && !loading && (
              <div className="bg-pearl/70 border border-border-pearl rounded-[8px] p-7 sm:p-10 space-y-8">
                <div>
                  <span className="font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir block mb-2">
                    What Happens After You Order
                  </span>
                  <h2 className="font-cormorant font-normal text-[32px] sm:text-[38px] text-ink leading-tight">
                    From Our Workbench to Your Doorstep
                  </h2>
                  <p className="font-inter font-light text-[14px] text-muted mt-2">
                    Every ring, stud, and tennis bracelet is crafted to order in
                    recycled 14K/18K gold and ships via insured courier across
                    the USA &amp; Canada.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {FULFILLMENT_TIMELINE.map((stage) => (
                    <div
                      key={stage.step}
                      className="bg-pure-white border border-border-pearl rounded-[6px] p-5"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-cormorant italic text-[24px] text-plum-noir leading-none">
                          {stage.step}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-pearl border border-border-pearl font-inter text-[10px] uppercase tracking-[1.2px] text-plum-noir font-medium">
                          {stage.window}
                        </span>
                      </div>
                      <h3 className="font-cormorant text-[21px] text-ink font-normal mb-1.5">
                        {stage.title}
                      </h3>
                      <p className="font-inter font-light text-[13px] text-muted leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STATE B — Order Not Found */}
            {searched && !order && !loading && (
              <div className="bg-pearl border border-border-pearl rounded-[8px] p-8 sm:p-12 text-center space-y-5">
                <div className="w-14 h-14 mx-auto rounded-full bg-pure-white border border-plum-noir/25 flex items-center justify-center">
                  <Package className="w-6 h-6 text-plum-noir stroke-[1.5]" />
                </div>
                <h2 className="font-cormorant text-[32px] text-ink font-normal">
                  We Couldn&apos;t Locate That Order
                </h2>
                <p className="font-inter font-light text-[14px] text-muted max-w-md mx-auto leading-relaxed">
                  Double-check your confirmation email for the exact order code
                  and checkout email address, or message our client concierge
                  for immediate lookup.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] tracking-[1.6px] uppercase px-6 py-3.5 rounded-[2px] transition-colors"
                  >
                    Ask Client Concierge
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] tracking-[1.6px] uppercase px-6 py-3.5 rounded-[2px] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp Concierge
                  </a>
                </div>
              </div>
            )}

            {/* STATE C — Order Found */}
            {searched && order && !loading && (
              <div className="bg-pure-white border border-border-pearl rounded-[8px] p-6 sm:p-9 shadow-[0_12px_36px_rgba(35,15,29,0.06)] space-y-8">
                {/* Order Summary Masthead */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-pearl">
                  <div>
                    <span className="font-inter text-[10px] uppercase tracking-[2px] text-plum-noir font-semibold">
                      {order.isSample
                        ? "Sample Tracking Preview"
                        : "Order Confirmation"}
                    </span>
                    <h2 className="font-cormorant text-[32px] sm:text-[36px] text-ink leading-tight mt-0.5">
                      {order.orderNumber}
                    </h2>
                    <p className="font-inter font-light text-[13px] text-muted mt-1">
                      Ordered on{" "}
                      <strong className="font-medium text-ink">
                        {formatOrderDate(order.createdAt)}
                      </strong>{" "}
                      &bull; Destination:{" "}
                      {order.shippingCountry === "CA" ? "Canada" : "United States"}
                    </p>
                  </div>

                  <span
                    className={`self-start sm:self-center px-3.5 py-1.5 rounded-full font-inter text-[11px] font-semibold uppercase tracking-[1.4px] ${
                      isCancelled
                        ? "bg-red-50 border border-red-200 text-red-800"
                        : "bg-pearl border border-plum-noir/30 text-plum-noir"
                    }`}
                  >
                    {isCancelled
                      ? "Cancelled"
                      : STEPS[currentStepIndex]?.label || order.status}
                  </span>
                </div>

                {/* Progress Stepper OR Cancelled Banner */}
                {isCancelled ? (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-4 rounded-[6px] font-inter text-[13px]">
                    This order has been cancelled. Reach out to our concierge
                    desk if you have any questions about refund timing.
                  </div>
                ) : (
                  <div className="w-full flex items-center justify-between relative pt-2 pb-4 px-1 sm:px-3">
                    {STEPS.map((step, index) => {
                      const isCompleted = index < currentStepIndex;
                      const isCurrent = index === currentStepIndex;
                      const showConnector = index < STEPS.length - 1;

                      return (
                        <div
                          key={step.key}
                          className="flex-grow flex items-center relative z-10"
                        >
                          <div className="flex flex-col items-center mx-auto text-center relative z-20">
                            <div
                              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all ${
                                isCompleted
                                  ? "bg-plum-noir text-pure-white"
                                  : isCurrent
                                    ? "bg-velvet-noir text-pure-white ring-4 ring-plum-noir/15"
                                    : "bg-pearl border border-border-pearl text-muted"
                              }`}
                            >
                              {isCompleted ? (
                                <Check className="w-4 h-4 stroke-[2.5]" />
                              ) : (
                                <span className="font-inter text-[11px] font-semibold">
                                  {index + 1}
                                </span>
                              )}
                            </div>
                            <span
                              className={`mt-2.5 block font-inter text-[10px] sm:text-[11px] tracking-[0.5px] leading-tight sm:whitespace-nowrap max-w-[74px] sm:max-w-none ${
                                isCompleted
                                  ? "text-plum-noir font-medium"
                                  : isCurrent
                                    ? "text-ink font-semibold"
                                    : "text-muted font-light"
                              }`}
                            >
                              {step.label}
                            </span>
                          </div>

                          {showConnector && (
                            <div
                              className={`absolute left-[50%] right-[-50%] top-4 sm:top-[18px] h-[2px] -z-10 ${
                                index < currentStepIndex
                                  ? "bg-plum-noir"
                                  : "bg-border-pearl"
                              }`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Carrier Tracking Card */}
                {(order.trackingNumber || order.courierPartner) &&
                  !isCancelled && (
                    <div className="bg-pearl border border-border-pearl rounded-[6px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <Truck className="w-5 h-5 text-plum-noir shrink-0 mt-0.5" />
                        <div>
                          <p className="font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir font-semibold">
                            {order.courierPartner ||
                              BRAND_CONFIG.shipping.carrierLabel}
                          </p>
                          {order.trackingNumber ? (
                            <p className="font-inter font-medium text-[14px] text-ink mt-0.5">
                              Tracking ID: {order.trackingNumber}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {order.trackingNumber && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyTracking(order.trackingNumber!)
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-pure-white border border-border-pearl hover:border-plum-noir font-inter text-[11px] uppercase tracking-[1.2px] text-ink shrink-0"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {copiedTracking ? "Copied" : "Copy ID"}
                        </button>
                      )}
                    </div>
                  )}

                {/* Order Items */}
                <div className="border-t border-b border-border-pearl py-6 space-y-4">
                  <h3 className="font-inter font-semibold text-[11px] uppercase tracking-[1.8px] text-plum-noir">
                    Items in This Shipment
                  </h3>

                  <div className="divide-y divide-border-pearl">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="py-4 flex items-center justify-between gap-4 font-inter"
                      >
                        <div className="min-w-0">
                          <h4 className="font-cormorant text-[20px] text-ink leading-snug">
                            {item.productName}
                          </h4>
                          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-muted font-light mt-0.5">
                            {item.selectedKarat && (
                              <span>Purity: {item.selectedKarat}</span>
                            )}
                            {item.selectedColour && (
                              <span>Metal: {item.selectedColour}</span>
                            )}
                            {item.selectedSize && (
                              <span>Size: US/CA {item.selectedSize}</span>
                            )}
                            <span>
                              Qty: {item.quantity} &times;{" "}
                              {formatMoneyVal(item.unitPrice, order.currency)}
                            </span>
                          </div>
                        </div>

                        <span className="font-semibold text-[15px] text-ink shrink-0">
                          {formatMoneyVal(item.lineTotal, order.currency)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-border-pearl font-inter text-[14px] space-y-2">
                    <div className="flex justify-between items-center text-muted">
                      <span className="font-light">Payment Status</span>
                      <span className="uppercase text-[11px] font-semibold tracking-[1px] text-plum-noir">
                        {order.paymentStatus} ({order.paymentProvider})
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-[17px] text-ink pt-2 font-semibold">
                      <span>Total ({order.currency})</span>
                      <span>
                        {formatMoneyVal(order.totalAmount, order.currency)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Estimated Delivery */}
                {!isCancelled && order.status?.toLowerCase() !== "delivered" && (
                  <div className="bg-pearl border border-border-pearl rounded-[6px] p-4 flex flex-col justify-center">
                    <span className="font-inter text-[10px] uppercase tracking-[1.6px] text-plum-noir font-semibold">
                      Estimated Arrival
                    </span>
                    <p className="font-cormorant text-[22px] text-ink mt-0.5">
                      {order.estimatedDeliveryDate
                        ? formatOrderDate(order.estimatedDeliveryDate)
                        : "Within 10–14 Business Days"}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Shipping & Returns Support Strip */}
      <section className="w-full bg-pearl border-t border-border-pearl py-12 px-6 sm:px-10 lg:px-12">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-plum-noir shrink-0 mt-0.5" />
            <div>
              <p className="font-cormorant text-[24px] text-ink leading-snug">
                Every parcel is insured from our bench until your signature.
              </p>
              <p className="font-inter font-light text-[13px] text-muted mt-0.5">
                Includes 30-day complimentary returns across the USA &amp;
                Canada and 1st-year ring resizing support.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/shipping-warranty"
              className="px-5 py-3 border border-plum-noir text-plum-noir hover:bg-plum-noir hover:text-pure-white font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
            >
              Shipping &amp; Warranty
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 bg-plum-noir text-pure-white hover:bg-velvet-noir font-inter font-medium text-[11px] uppercase tracking-[1.6px] rounded-[2px] transition-colors"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
