"use client";

import { useEffect, useState } from "react";
import { Check, Plus, Trash2, X } from "lucide-react";

interface PromoRow {
  id: string;
  code: string;
  discountPercentage: string;
  maxDiscountUsd: string | null;
  minOrderUsd: string;
  usageCount: number;
  usageLimit: number | null;
  showInBanner: boolean;
  isActive: boolean;
}

export default function AdminPromoCodesPage() {
  const [rows, setRows] = useState<PromoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [code, setCode] = useState("");
  const [pct, setPct] = useState("10");
  const [minOrder, setMinOrder] = useState("500");
  const [maxDiscount, setMaxDiscount] = useState("");
  const [usageLimit, setUsageLimit] = useState("");
  const [showInBanner, setShowInBanner] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/promo-codes");
      if (res.ok) {
        const data = await res.json();
        setRows(data.promoCodes || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/promo-codes")
      .then((r) => (r.ok ? r.json() : { promoCodes: [] }))
      .then((d) => {
        if (active) setRows(d.promoCodes || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccessMsg("");
    try {
      const res = await fetch("/api/admin/promo-codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          discountPercentage: Number(pct),
          minOrderUsd: Number(minOrder) || 0,
          maxDiscountUsd: maxDiscount ? Number(maxDiscount) : null,
          usageLimit: usageLimit ? Number.parseInt(usageLimit, 10) : null,
          showInBanner,
          isActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to create promo code.");
      } else {
        setSuccessMsg(`Promo code "${code.trim().toUpperCase()}" created.`);
        setCode("");
        setPct("10");
        setMinOrder("500");
        setMaxDiscount("");
        setUsageLimit("");
        setShowInBanner(false);
        setIsActive(true);
        setShowForm(false);
        await load();
      }
    } finally {
      setSaving(false);
    }
  };

  const toggle = async (row: PromoRow) => {
    await fetch("/api/admin/promo-codes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, isActive: !row.isActive }),
    });
    setRows((prev) =>
      prev.map((r) =>
        r.id === row.id ? { ...r, isActive: !row.isActive } : r
      )
    );
  };

  const remove = async (row: PromoRow) => {
    if (!window.confirm(`Delete promo code "${row.code}"?`)) return;
    await fetch(`/api/admin/promo-codes?id=${row.id}`, { method: "DELETE" });
    setRows((prev) => prev.filter((r) => r.id !== row.id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Promo Codes
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Create and manage percentage discounts for USA &amp; Canada orders.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowForm((v) => !v);
            setError("");
          }}
          className="inline-flex items-center justify-center gap-2 rounded bg-plum-noir px-5 py-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-md transition-colors hover:bg-velvet-noir"
        >
          {showForm ? (
            <>
              <X className="h-3.5 w-3.5" />
              Cancel
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add Promo Code
            </>
          )}
        </button>
      </div>

      {successMsg ? (
        <div className="flex items-center gap-2 rounded border border-plum-noir/30 bg-plum-noir/5 px-4 py-3 text-[13px] font-medium text-plum-noir">
          <Check className="h-4 w-4 shrink-0" />
          {successMsg}
        </div>
      ) : null}

      {showForm ? (
        <form
          onSubmit={handleAdd}
          className="space-y-6 rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="font-serif text-[22px] font-normal uppercase tracking-wide text-ink">
            New Promo Code
          </h2>
          {error ? (
            <div className="rounded border border-plum-noir/25 bg-pearl px-4 py-3 text-[13px] text-plum-noir">
              {error}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Code *
              </label>
              <input
                required
                placeholder="WELCOME10"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 font-mono text-[13px] uppercase tracking-wider text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Discount % *
              </label>
              <input
                required
                type="number"
                min="1"
                max="100"
                value={pct}
                onChange={(e) => setPct(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Min Order (USD)
              </label>
              <input
                type="number"
                min="0"
                value={minOrder}
                onChange={(e) => setMinOrder(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Max Discount Cap (USD)
              </label>
              <input
                type="number"
                min="0"
                placeholder="Optional"
                value={maxDiscount}
                onChange={(e) => setMaxDiscount(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Usage Limit
              </label>
              <input
                type="number"
                min="1"
                placeholder="Unlimited"
                value={usageLimit}
                onChange={(e) => setUsageLimit(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-border-pearl pt-5">
            <div className="flex flex-wrap gap-6">
              <label className="flex cursor-pointer items-center gap-3 select-none">
                <button
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  onClick={() => setIsActive((v) => !v)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    isActive ? "bg-plum-noir" : "bg-border-pearl"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-pure-white shadow transition-transform ${
                      isActive ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
                <span className="text-[13px] text-ink">Active</span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 select-none">
                <button
                  type="button"
                  role="switch"
                  aria-checked={showInBanner}
                  onClick={() => setShowInBanner((v) => !v)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    showInBanner ? "bg-velvet-noir" : "bg-border-pearl"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-pure-white shadow transition-transform ${
                      showInBanner ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
                <span className="text-[13px] text-ink">Feature in Banner</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="rounded bg-plum-noir px-7 py-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-md transition-colors hover:bg-velvet-noir disabled:opacity-50"
            >
              {saving ? "Creating..." : "Create Promo Code"}
            </button>
          </div>
        </form>
      ) : null}

      <div className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
        {loading ? (
          <div className="space-y-4 p-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded bg-pearl" />
            ))}
          </div>
        ) : rows.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl/50">
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Code
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Discount
                  </th>
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Rules (USD)
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Uses
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Banner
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
                {rows.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-pearl/35">
                    <td className="p-5">
                      <span className="rounded bg-pearl px-3 py-1 font-mono text-[13px] font-semibold tracking-wider text-plum-noir">
                        {p.code}
                      </span>
                    </td>
                    <td className="p-5 text-center text-[15px] font-semibold text-plum-noir">
                      {p.discountPercentage}%
                    </td>
                    <td className="p-5 text-[12px] text-muted">
                      Min ${p.minOrderUsd}
                      {p.maxDiscountUsd ? ` · Cap $${p.maxDiscountUsd}` : ""}
                    </td>
                    <td className="p-5 text-center font-mono text-[12px]">
                      {p.usageCount}
                      {p.usageLimit ? ` / ${p.usageLimit}` : ""}
                    </td>
                    <td className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider">
                      {p.showInBanner ? (
                        <span className="text-plum-noir">Yes</span>
                      ) : (
                        <span className="text-muted">No</span>
                      )}
                    </td>
                    <td className="p-5 text-center">
                      <button
                        type="button"
                        onClick={() => toggle(p)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                          p.isActive
                            ? "bg-plum-noir text-pure-white hover:bg-velvet-noir"
                            : "border border-border-pearl bg-pearl text-muted hover:text-ink"
                        }`}
                      >
                        {p.isActive ? "Active" : "Paused"}
                      </button>
                    </td>
                    <td className="p-5 text-center">
                      <button
                        type="button"
                        onClick={() => remove(p)}
                        aria-label={`Delete ${p.code}`}
                        className="rounded p-2 text-muted transition-colors hover:bg-pearl hover:text-plum-noir"
                      >
                        <Trash2 className="h-4 w-4 stroke-[1.5]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
            <h3 className="mb-2 font-serif text-[24px] font-normal uppercase text-ink">
              No Promo Codes Yet
            </h3>
            <p className="mb-6 max-w-[340px] text-[14px] font-light text-muted">
              Create your first promo code to offer exclusive North American
              launch savings.
            </p>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded bg-plum-noir px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow transition-colors hover:bg-velvet-noir"
            >
              Add First Promo Code
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
