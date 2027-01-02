"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, CreditCard, ShieldCheck } from "lucide-react";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";
import { formatMoney, type SupportedCountry } from "@/config/currency";

const US_STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID",
  "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO",
  "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA",
  "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
];

const CA_PROVINCES = [
  "AB", "BC", "MB", "NB", "NL", "NT", "NS", "NU", "ON", "PE", "QC", "SK", "YT",
];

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

export default function CheckoutClient() {
  const router = useRouter();
  const { items } = useCart();
  const { country: activeCountry, setCountry } = useCurrency();

  const [country, setShippingCountry] =
    useState<SupportedCountry>(activeCountry);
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
        const data = await res.json().catch(() => ({}));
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
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
          shippingAddress: {
            fullName: customerName.trim(),
            line1: line1.trim(),
            line2: line2.trim(),
            city: city.trim(),
            stateOrProvince: stateOrProvince.trim(),
            postalCode: postalCode.trim(),
            country,
            phone: customerPhone.trim(),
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

      const data = await res.json().catch(() => ({}));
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
        <h1 className="font-cormorant text-[40px] font-normal text-ink">
          Your bag is empty
        </h1>
        <p className="mt-2 font-inter text-sm text-muted">
          Add fine lab-grown diamond pieces before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block bg-plum-noir px-8 py-3.5 text-xs font-inter font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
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

  const regions = country === "CA" ? CA_PROVINCES : US_STATES;

  return (
    <div className="w-full bg-pure-white text-ink">
      <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto w-full">
        {/* Page Title & Breadcrumbs */}
        <div className="mb-10">
          <h1 className="font-cormorant font-normal text-[40px] text-ink leading-tight mb-2">
            Checkout
          </h1>
          <nav className="font-inter text-[13px] text-muted">
            <Link
              href="/cart"
              className="hover:text-plum-noir transition-colors"
            >
              Bag
            </Link>{" "}
            &gt; <span className="text-ink">Checkout</span>
          </nav>
        </div>

        {/* Layout Grid (verbatim 58% / 42% Bhavnagar-Ecom split) */}
        <form
          onSubmit={handleCheckout}
          className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Form (58% width) */}
          <div className="w-full lg:w-[58%] space-y-12">
            {/* Section 1: Contact Information */}
            <div>
              <h2 className="font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-ink pb-3 border-b border-border-pearl mb-6">
                CONTACT INFORMATION
              </h2>
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="checkout-fullName"
                    className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                  >
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="checkout-fullName"
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                  >
                    Phone Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="checkout-phone"
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                  />
                  <p className="mt-1 font-inter font-light text-[12px] text-muted">
                    For insured courier signature &amp; delivery updates
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                  >
                    Email Address <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="checkout-email"
                    required
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: USA & Canada Shipping Address */}
            <div>
              <h2 className="font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-ink pb-3 border-b border-border-pearl mb-6">
                SHIPPING ADDRESS (USA &amp; CANADA ONLY)
              </h2>
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="checkout-country"
                    className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                  >
                    Country &amp; Currency{" "}
                    <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="checkout-country"
                    value={country}
                    onChange={(e) => {
                      const next = e.target.value as SupportedCountry;
                      setShippingCountry(next);
                      setStateOrProvince("");
                      setCountry(next);
                    }}
                    className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink bg-pure-white transition-all"
                  >
                    <option value="US">United States (USD $)</option>
                    <option value="CA">Canada (CAD CA$)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-line1"
                    className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                  >
                    Street Address <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="checkout-line1"
                    required
                    type="text"
                    value={line1}
                    onChange={(e) => setLine1(e.target.value)}
                    placeholder={
                      country === "CA" ? "200 King Street West" : "580 Fifth Avenue"
                    }
                    className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-line2"
                    className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                  >
                    Apt, Suite, Unit (Optional)
                  </label>
                  <input
                    id="checkout-line2"
                    type="text"
                    value={line2}
                    onChange={(e) => setLine2(e.target.value)}
                    placeholder="Apt 4B, Suite 210"
                    className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label
                      htmlFor="checkout-city"
                      className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                    >
                      City <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="checkout-city"
                      required
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={country === "CA" ? "Toronto" : "New York"}
                      className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-region"
                      className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                    >
                      {country === "CA" ? "Province" : "US State"}{" "}
                      <span className="text-red-700">*</span>
                    </label>
                    <select
                      id="checkout-region"
                      required
                      value={stateOrProvince}
                      onChange={(e) => setStateOrProvince(e.target.value)}
                      className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink bg-pure-white transition-all"
                    >
                      <option value="">
                        {country === "CA" ? "Select Province" : "Select State"}
                      </option>
                      {regions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block font-inter font-medium text-[13px] tracking-[1px] uppercase text-ink mb-1.5"
                    >
                      {country === "CA" ? "Postal Code" : "ZIP Code"}{" "}
                      <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="checkout-postal"
                      required
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      maxLength={10}
                      placeholder={country === "CA" ? "M5V 2T6" : "10001"}
                      className="w-full h-12 border border-border-pearl rounded focus:outline-none focus:border-plum-noir px-4 font-inter font-normal text-[15px] text-ink placeholder:text-muted/60 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Payment Method (Cashfree Intl / PayPal) */}
            <div>
              <h2 className="font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-ink pb-3 border-b border-border-pearl mb-6">
                PAYMENT METHOD
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setProvider("cashfree")}
                  className={`rounded-lg p-5 text-left transition-all flex items-start gap-4 ${
                    provider === "cashfree"
                      ? "border-2 border-plum-noir bg-pearl"
                      : "border border-border-pearl bg-pure-white hover:border-plum-noir/50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-pure-white flex items-center justify-center border border-border-pearl shrink-0">
                    <CreditCard className="w-5 h-5 text-plum-noir stroke-[1.5]" />
                  </div>
                  <div>
                    <span className="block font-inter font-medium text-[14px] text-ink">
                      Cashfree International
                    </span>
                    <span className="block font-inter font-light text-[12px] text-muted mt-0.5">
                      Visa, Mastercard, Amex ({country === "CA" ? "CAD" : "USD"}
                      )
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setProvider("paypal")}
                  className={`rounded-lg p-5 text-left transition-all flex items-start gap-4 ${
                    provider === "paypal"
                      ? "border-2 border-plum-noir bg-pearl"
                      : "border border-border-pearl bg-pure-white hover:border-plum-noir/50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-pure-white flex items-center justify-center border border-border-pearl shrink-0">
                    <ShieldCheck className="w-5 h-5 text-plum-noir stroke-[1.5]" />
                  </div>
                  <div>
                    <span className="block font-inter font-medium text-[14px] text-ink">
                      PayPal Business
                    </span>
                    <span className="block font-inter font-light text-[12px] text-muted mt-0.5">
                      Buyer-protected PayPal ({country === "CA" ? "CAD" : "USD"}
                      )
                    </span>
                  </div>
                </button>
              </div>

              <div className="flex items-center space-x-2 text-muted font-inter font-light text-[12px] mt-4">
                <Lock className="w-3.5 h-3.5" />
                <span>
                  256-bit SSL encrypted {country === "CA" ? "CAD" : "USD"}{" "}
                  checkout &bull; Cash on Delivery is not available
                </span>
              </div>
            </div>

            {/* Place Order & Footnote */}
            <div className="pt-4 space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-center font-inter text-[13px] rounded">
                  {error}
                </div>
              )}
              <div className="flex gap-4">
                <Link
                  href="/cart"
                  className="w-1/2 h-14 bg-pure-white border border-plum-noir text-plum-noir font-inter font-medium text-[12px] tracking-[2px] uppercase flex items-center justify-center hover:bg-pearl transition-all duration-300 shadow-sm"
                >
                  CANCEL
                </Link>
                <button
                  type="submit"
                  disabled={submitting || !quote}
                  className="w-1/2 h-14 bg-plum-noir text-pure-white font-inter font-medium text-[12px] tracking-[2px] uppercase flex items-center justify-center hover:bg-velvet-noir disabled:opacity-50 transition-all duration-300 shadow-sm"
                >
                  {submitting
                    ? "INITIALIZING..."
                    : `PLACE ORDER (${provider === "paypal" ? "PAYPAL" : "CARD"})`}
                </button>
              </div>
              <p className="text-center font-inter font-light text-[12px] text-muted">
                Complimentary insured shipping on qualifying orders over $500
                USD
              </p>
            </div>
          </div>

          {/* Right Column: Order Summary (42% width) - Sticky */}
          <aside className="w-full lg:w-[42%] lg:sticky lg:top-28 bg-pearl border border-border-pearl p-7 md:p-8 rounded">
            <h2 className="font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-ink mb-6">
              ORDER SUMMARY
            </h2>

            {/* Items List */}
            <div className="divide-y divide-border-pearl border-b border-border-pearl mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {items.map((item) => {
                const variationDetails = [
                  item.selectedSize ? `Size: ${item.selectedSize}` : null,
                  item.selectedColour ? `Metal: ${item.selectedColour}` : null,
                  item.selectedShape
                    ? `Shape: ${
                        item.selectedShape.charAt(0).toUpperCase() +
                        item.selectedShape.slice(1)
                      }`
                    : null,
                  item.selectedDiamondWeight
                    ? `Diamond: ${item.selectedDiamondWeight}`
                    : null,
                  item.selectedKarat ? `Karat: ${item.selectedKarat}` : null,
                ]
                  .filter(Boolean)
                  .join(" • ");

                return (
                  <div
                    key={item.key}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative w-16 h-16 rounded overflow-hidden flex-shrink-0 bg-pure-white border border-border-pearl">
                        <MediaImage
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          sizes="64px"
                          transformWidth={140}
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-inter font-medium text-[14px] text-ink leading-snug truncate">
                          {item.name}
                        </h4>
                        {variationDetails && (
                          <p className="font-inter font-light text-[12px] text-muted mt-0.5">
                            {variationDetails}
                          </p>
                        )}
                        <p className="font-inter font-light text-[12px] text-muted mt-0.5">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Promo Code Section */}
            <div className="mb-6 pb-6 border-b border-border-pearl">
              <h3 className="font-inter font-medium text-[12px] tracking-[1.5px] uppercase text-ink mb-3">
                HAVE A PROMO CODE?
              </h3>

              {appliedPromo ? (
                <div className="bg-pure-white border border-plum-noir/40 rounded p-3 flex justify-between items-center">
                  <div>
                    <span className="font-inter font-medium text-[13px] text-plum-noir">
                      {appliedPromo} applied
                    </span>
                    {quote?.promoMessage && (
                      <span className="block font-inter font-light text-[11px] text-muted mt-0.5">
                        {quote.promoMessage}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedPromo(null);
                      setPromoCode("");
                    }}
                    className="text-plum-noir hover:underline font-inter font-medium text-[12px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-grow h-10 bg-pure-white border border-border-pearl rounded px-3 font-inter text-[13px] uppercase focus:outline-none focus:border-plum-noir"
                  />
                  <button
                    type="button"
                    onClick={() => setAppliedPromo(promoCode.trim() || null)}
                    disabled={!promoCode.trim()}
                    className="h-10 px-4 bg-plum-noir text-pure-white font-inter font-medium text-[12px] tracking-[1px] rounded hover:bg-velvet-noir disabled:opacity-50 transition-colors"
                  >
                    APPLY
                  </button>
                </div>
              )}
              {!appliedPromo && quote?.promoMessage ? (
                <p className="mt-2 font-inter text-[11px] text-plum-noir">
                  {quote.promoMessage}
                </p>
              ) : null}
            </div>

            {/* Summary lines */}
            <div className="space-y-3 font-inter">
              <div className="flex justify-between items-center text-[15px] text-ink">
                <span className="font-light text-muted">Subtotal</span>
                <span className="font-medium">
                  {quote ? fmt(quote.subtotal) : "Calculating..."}
                </span>
              </div>

              {quote && quote.discount > 0 ? (
                <div className="flex justify-between items-center text-[15px] text-plum-noir">
                  <span className="font-light">
                    Discount ({quote.promoCodeUsed})
                  </span>
                  <span className="font-medium">-{fmt(quote.discount)}</span>
                </div>
              ) : null}

              <div className="flex justify-between items-center text-[15px] text-ink">
                <span className="font-light text-muted">Insured Delivery</span>
                <span className="font-medium">
                  {quote
                    ? quote.shipping === 0
                      ? "FREE"
                      : fmt(quote.shipping)
                    : "..."}
                </span>
              </div>

              {quote && quote.tax > 0 ? (
                <div className="flex justify-between items-center text-[15px] text-ink">
                  <span className="font-light text-muted">Estimated Tax</span>
                  <span className="font-medium">{fmt(quote.tax)}</span>
                </div>
              ) : null}

              <div className="border-t border-border-pearl my-2 pt-3">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium text-[16px] text-ink">
                    Total ({quote?.currency || (country === "CA" ? "CAD" : "USD")}
                    )
                  </span>
                  <span className="font-semibold text-[20px] text-plum-noir">
                    {quote ? fmt(quote.total) : "..."}
                  </span>
                </div>
                <p className="font-light text-[12px] text-muted text-right mt-1">
                  Server-verified live pricing &bull; Signature required on
                  delivery
                </p>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
