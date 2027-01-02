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
  const [loading, setLoading] = useState(true);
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
      })
      .finally(() => setLoading(false));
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
    "w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink transition-all focus:border-plum-noir focus:bg-pure-white focus:outline-none";

  const liveRateNum = Number(rate999Usd) || 0;
  const liveCadFx = Number(cadPerUsd) || 1.38;
  const karatPreviews = [
    { label: "9K Gold", multiplier: 9 },
    { label: "10K Gold", multiplier: 10 },
    { label: "14K Gold", multiplier: 14 },
    { label: "18K Gold", multiplier: 18 },
    { label: "22K Gold", multiplier: 22 },
    { label: "Platinum (24K Ref)", multiplier: 24 },
  ].map(({ label, multiplier }) => {
    const usdPerGram = (liveRateNum / 24) * multiplier;
    return {
      label,
      usdPerGram,
      cadPerGram: usdPerGram * liveCadFx,
    };
  });

  return (
    <div className="max-w-4xl space-y-8">
      <div className="border-b border-border-pearl pb-5">
        <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
          Gold &amp; FX Rates
        </h1>
        <p className="mt-1 text-[13px] font-light text-muted">
          Saving immediately revalidates cached storefront prices across `/`,
          `/shop`, `/offers`, and every product page.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-6 rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm sm:p-8"
      >
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 w-full animate-pulse rounded bg-pearl" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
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
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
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
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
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
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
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
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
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
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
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

            {/* Live Karat Rate Preview (mirrors Bhavnagar-Ecom) */}
            <div className="space-y-3 border-t border-border-pearl pt-6">
              <div>
                <h2 className="font-serif text-[22px] font-normal uppercase tracking-wide text-ink">
                  Live Karat Preview Calculations
                </h2>
                <p className="text-[12px] text-muted">
                  Per-gram metal rates calculated live from the 24K (999) rate
                  above.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {karatPreviews.map((k) => (
                  <div
                    key={k.label}
                    className="space-y-1 rounded-md border border-border-pearl bg-pearl/70 p-3.5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                      {k.label}
                    </p>
                    <p className="text-[14px] font-semibold text-plum-noir">
                      ${k.usdPerGram.toFixed(2)}/g
                    </p>
                    <p className="text-[11px] text-muted">
                      CA${k.cadPerGram.toFixed(2)}/g
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {error ? (
              <div className="rounded border border-plum-noir/25 bg-pearl px-4 py-3 text-[13px] text-plum-noir">
                {error}
              </div>
            ) : null}
            {saved ? (
              <div className="flex items-center gap-2 rounded border border-plum-noir/30 bg-plum-noir/5 px-4 py-3 text-[13px] font-medium text-plum-noir">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Rates updated &amp; storefront cache refreshed!
              </div>
            ) : null}

            <div className="border-t border-border-pearl pt-5">
              <button
                type="submit"
                disabled={saving}
                className="rounded bg-plum-noir px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[2px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save & Refresh Prices"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
