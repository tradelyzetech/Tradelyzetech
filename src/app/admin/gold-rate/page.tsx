"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function AdminGoldRatePage() {
  const [rate999Usd, setRate999Usd] = useState("95.00");
  const [cadPerUsd, setCadPerUsd] = useState("1.3800");
  const [defaultTaxPct, setDefaultTaxPct] = useState("0.00");
  const [freeShippingThresholdUsd, setFreeShippingThresholdUsd] = useState("500.00");
  const [usShippingFeeUsd, setUsShippingFeeUsd] = useState("0.00");
  const [caShippingFeeUsd, setCaShippingFeeUsd] = useState("25.00");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/gold-rate")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.pricingConfig) {
          const c = d.pricingConfig;
          setRate999Usd(String(c.rate999Usd));
          setCadPerUsd(String(c.cadPerUsd));
          setDefaultTaxPct(String(c.defaultTaxPct));
          setFreeShippingThresholdUsd(String(c.freeShippingThresholdUsd));
          setUsShippingFeeUsd(String(c.usShippingFeeUsd));
          setCaShippingFeeUsd(String(c.caShippingFeeUsd));
        }
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const res = await fetch("/api/admin/gold-rate", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rate999Usd: Number(rate999Usd),
          cadPerUsd: Number(cadPerUsd),
          defaultTaxPct: Number(defaultTaxPct),
          freeShippingThresholdUsd: Number(freeShippingThresholdUsd),
          usShippingFeeUsd: Number(usShippingFeeUsd),
          caShippingFeeUsd: Number(caShippingFeeUsd),
        }),
      });
      const data = await res.json();
      if (!res.ok) setError(data?.error || "Update failed.");
      else setSaved(true);
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full border border-border-pearl bg-pure-white px-4 py-3 text-sm focus:border-plum-noir focus:outline-none";

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Dynamic Pricing
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Live Gold &amp; FX Rates
        </h1>
        <p className="mt-2 text-sm text-muted">
          Saving immediately revalidates cached storefront prices across `/`,
          `/shop`, and every product page.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="border border-border-pearl bg-pearl p-6 space-y-5"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              24K (999) Gold Rate (USD / gram)
            </label>
            <input
              required
              type="number"
              step="0.01"
              value={rate999Usd}
              onChange={(e) => setRate999Usd(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Exchange Rate (1 USD → CAD)
            </label>
            <input
              required
              type="number"
              step="0.0001"
              value={cadPerUsd}
              onChange={(e) => setCadPerUsd(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Default Tax (%)
            </label>
            <input
              required
              type="number"
              step="0.01"
              value={defaultTaxPct}
              onChange={(e) => setDefaultTaxPct(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Free Shipping Threshold (USD)
            </label>
            <input
              required
              type="number"
              step="1"
              value={freeShippingThresholdUsd}
              onChange={(e) => setFreeShippingThresholdUsd(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              US Shipping Fee (USD)
            </label>
            <input
              required
              type="number"
              step="0.01"
              value={usShippingFeeUsd}
              onChange={(e) => setUsShippingFeeUsd(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Canada Shipping Fee (USD)
            </label>
            <input
              required
              type="number"
              step="0.01"
              value={caShippingFeeUsd}
              onChange={(e) => setCaShippingFeeUsd(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
        {saved ? (
          <p className="inline-flex items-center gap-2 text-xs font-medium text-plum-noir">
            <CheckCircle2 className="h-4 w-4" />
            Rates updated &amp; storefront cache refreshed!
          </p>
        ) : null}

        <button
          type="submit"
          disabled={saving}
          className="bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save & Refresh Prices"}
        </button>
      </form>
    </div>
  );
}
