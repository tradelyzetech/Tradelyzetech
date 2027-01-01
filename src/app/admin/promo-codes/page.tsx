"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

interface PromoRow {
  id: string;
  code: string;
  discountPercentage: string;
  minOrderUsd: string;
  usageCount: number;
  isActive: boolean;
}

export default function AdminPromoCodesPage() {
  const [rows, setRows] = useState<PromoRow[]>([]);
  const [code, setCode] = useState("");
  const [pct, setPct] = useState("10");
  const [minOrder, setMinOrder] = useState("500");

  const load = async () => {
    const res = await fetch("/api/admin/promo-codes");
    if (res.ok) {
      const data = await res.json();
      setRows(data.promoCodes || []);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/promo-codes")
      .then((r) => (r.ok ? r.json() : { promoCodes: [] }))
      .then((d) => {
        if (active) setRows(d.promoCodes || []);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/promo-codes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        discountPercentage: Number(pct),
        minOrderUsd: Number(minOrder) || 0,
      }),
    });
    setCode("");
    void load();
  };

  const toggle = async (row: PromoRow) => {
    await fetch("/api/admin/promo-codes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, isActive: !row.isActive }),
    });
    void load();
  };

  const remove = async (id: string) => {
    await fetch(`/api/admin/promo-codes?id=${id}`, { method: "DELETE" });
    void load();
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Promotions
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Promo Codes
        </h1>
      </div>

      <form
        onSubmit={handleAdd}
        className="flex flex-wrap gap-3 border border-border-pearl bg-pearl p-5"
      >
        <input
          required
          placeholder="CODE (e.g. WELCOME10)"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          className="flex-1 min-w-44 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm uppercase"
        />
        <input
          required
          type="number"
          min="1"
          max="100"
          placeholder="% Off"
          value={pct}
          onChange={(e) => setPct(e.target.value)}
          className="w-28 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm"
        />
        <input
          type="number"
          min="0"
          placeholder="Min USD"
          value={minOrder}
          onChange={(e) => setMinOrder(e.target.value)}
          className="w-32 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="bg-plum-noir px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
        >
          Create
        </button>
      </form>

      <ul className="divide-y divide-border-pearl border border-border-pearl">
        {rows.map((p) => (
          <li key={p.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-semibold text-plum-noir">{p.code}</p>
              <p className="text-xs text-muted">
                {p.discountPercentage}% off · Min ${p.minOrderUsd} USD · Used{" "}
                {p.usageCount}x
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggle(p)}
                className={`px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
                  p.isActive
                    ? "bg-plum-noir text-pure-white"
                    : "border border-border-pearl text-muted"
                }`}
              >
                {p.isActive ? "Active" : "Paused"}
              </button>
              <button
                type="button"
                onClick={() => remove(p.id)}
                className="p-1.5 text-muted hover:text-plum-noir"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
