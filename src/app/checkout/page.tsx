"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, CreditCard } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { formatMoney, type SupportedCountry } from "@/config/currency";

interface ServerQuote {
  country: SupportedCountry;
  currency: "USD" | "CAD";
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  promoCodeUsed: string | null;
  promoMessage: string | null;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items } = useCart();
  const { country: activeCountry, setCountry } = useCurrency();

  const [country, setShippingCountry] = useState<SupportedCountry>(activeCountry);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [stateOrProvince, setStateOrProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [provider, setProvider] = useState<"cashfree" | "paypal">("cashfree");
  const [quote, setQuote] = useState<ServerQuote | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;
    const controller = new AbortController();

    async function fetchQuote() {
      try {
        const res = await fetch("/api/checkout/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            country,
            promoCode: appliedPromo,
            items: items.map((i) => ({
              productId: i.productId,
              quantity: i.quantity,
              selectedSize: i.selectedSize,
              selectedColour: i.selectedColour,
              selectedKarat: i.selectedKarat,
              selectedShape: i.selectedShape,
              selectedDiamondWeight: i.selectedDiamondWeight,
              engravingText: i.engravingText,
              engravingFont: i.engravingFont,
            })),
          }),
        });
        const data = await res.json();
        if (controller.signal.aborted) return;
        if (!res.ok) {
          setError(data?.error || "Unable to verify pricing.");
        } else {
          setQuote(data);
          setError(null);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Unable to reach pricing server.");
        }
      }
    }

    void fetchQuote();
    return () => controller.abort();
  }, [items, country, appliedPromo]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const endpoint =
        provider === "paypal"
          ? "/api/checkout/paypal/create"
          : "/api/checkout/cashfree/create";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country,
          promoCode: appliedPromo,
          idempotencyKey: crypto.randomUUID(),
          customerName,
          customerEmail,
          customerPhone,
          shippingAddress: {
            fullName: customerName,
            line1,
            line2,
            city,
            stateOrProvince,
            postalCode,
            country,
            phone: customerPhone,
          },
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            selectedSize: i.selectedSize,
            selectedColour: i.selectedColour,
            selectedKarat: i.selectedKarat,
            selectedShape: i.selectedShape,
            selectedDiamondWeight: i.selectedDiamondWeight,
            engravingText: i.engravingText,
            engravingFont: i.engravingFont,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Checkout could not be initialized.");
        return;
      }

      if (provider === "paypal" && data.approveUrl) {
        window.location.href = data.approveUrl;
        return;
      }

      router.push(`/order-confirmed/${data.orderNumber}`);
    } catch {
      setError("Network error while initializing payment.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl font-light text-ink">
          Your bag is empty
        </h1>
        <Link
          href="/shop"
          className="mt-6 inline-block bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const fmt = (n: number) =>
    formatMoney(n, quote?.currency || (country === "CA" ? "CAD" : "USD"), {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-14">
      <div className="border-b border-border-pearl pb-6">
        <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-plum-noir">
          <Lock className="h-3.5 w-3.5" />
          <span>Secure Checkout</span>
        </p>
        <h1 className="mt-2 font-serif text-4xl font-light text-ink">
          Shipping &amp; Payment
        </h1>
      </div>

      <form
        onSubmit={handleCheckout}
        className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]"
      >
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Contact Details</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none sm:col-span-2"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
              <input
                required
                type="tel"
                placeholder="Phone Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">
              Shipping Address (USA &amp; Canada Only)
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <select
                value={country}
                onChange={(e) => {
                  const next = e.target.value as SupportedCountry;
                  setShippingCountry(next);
                  setCountry(next);
                }}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none sm:col-span-2"
              >
                <option value="US">United States (USD)</option>
                <option value="CA">Canada (CAD)</option>
              </select>
              <input
                required
                placeholder="Street Address"
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none sm:col-span-2"
              />
              <input
                placeholder="Apartment, Suite (Optional)"
                value={line2}
                onChange={(e) => setLine2(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none sm:col-span-2"
              />
              <input
                required
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
              <input
                required
                placeholder={country === "CA" ? "Province (e.g. ON)" : "State (e.g. NY)"}
                value={stateOrProvince}
                onChange={(e) => setStateOrProvince(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
              <input
                required
                placeholder={country === "CA" ? "Postal Code (M5V 2T6)" : "ZIP Code (10001)"}
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none sm:col-span-2"
              />
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-serif text-2xl text-ink">Payment Method</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setProvider("cashfree")}
                className={`flex items-center gap-3 border p-4 text-left transition-colors ${
                  provider === "cashfree"
                    ? "border-plum-noir bg-pearl"
                    : "border-border-pearl hover:border-plum-noir"
                }`}
              >
                <CreditCard className="h-5 w-5 text-plum-noir" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Cashfree International
                  </p>
                  <p className="text-[11px] text-muted">
                    Visa, Mastercard, Amex ({country === "CA" ? "CAD" : "USD"})
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setProvider("paypal")}
                className={`flex items-center gap-3 border p-4 text-left transition-colors ${
                  provider === "paypal"
                    ? "border-plum-noir bg-pearl"
                    : "border-border-pearl hover:border-plum-noir"
                }`}
              >
                <ShieldCheck className="h-5 w-5 text-plum-noir" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    PayPal Business
                  </p>
                  <p className="text-[11px] text-muted">
                    Buyer-protected PayPal ({country === "CA" ? "CAD" : "USD"})
                  </p>
                </div>
              </button>
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit border border-border-pearl bg-pearl p-6 space-y-5">
          <h2 className="font-serif text-2xl text-ink">Verified Summary</h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Promo code"
              className="flex-1 border border-border-pearl bg-pure-white px-3 py-2 text-xs uppercase focus:border-plum-noir focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setAppliedPromo(promoCode.trim() || null)}
              className="border border-plum-noir px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-plum-noir hover:bg-plum-noir hover:text-pure-white transition-colors"
            >
              Apply
            </button>
          </div>
          {quote?.promoMessage ? (
            <p className="text-xs text-plum-noir">{quote.promoMessage}</p>
          ) : null}

          <dl className="space-y-2.5 border-t border-border-pearl pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{quote ? fmt(quote.subtotal) : "Calculating..."}</dd>
            </div>
            {quote && quote.discount > 0 ? (
              <div className="flex justify-between text-plum-noir">
                <dt>Discount ({quote.promoCodeUsed})</dt>
                <dd>-{fmt(quote.discount)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between">
              <dt className="text-muted">Insured Shipping</dt>
              <dd>{quote ? (quote.shipping === 0 ? "FREE" : fmt(quote.shipping)) : "..."}</dd>
            </div>
            <div className="flex justify-between border-t border-border-pearl pt-3 font-semibold text-base text-plum-noir">
              <dt>Total ({quote?.currency || (country === "CA" ? "CAD" : "USD")})</dt>
              <dd>{quote ? fmt(quote.total) : "..."}</dd>
            </div>
          </dl>

          {error ? (
            <p className="border border-plum-noir/30 bg-pure-white px-3 py-2 text-xs text-plum-noir">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting || !quote}
            className="w-full bg-plum-noir py-4 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors disabled:opacity-50"
          >
            {submitting
              ? "Initializing Payment..."
              : `Pay ${quote ? fmt(quote.total) : ""} with ${
                  provider === "paypal" ? "PayPal" : "Cashfree"
                }`}
          </button>

          <p className="text-[11px] text-muted text-center">
            All prices recalculated securely from live rates on our server.
          </p>
        </aside>
      </form>
    </div>
  );
}
