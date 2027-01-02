"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface StyleRow {
  id: string;
  name: string;
  slug: string;
  isVisible: boolean;
}

export default function AdminSettingStylesPage() {
  const [rows, setRows] = useState<StyleRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [adding, setAdding] = useState(false);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/setting-styles");
      if (res.ok) {
        const data = await res.json();
        setRows(data.settingStyles || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/setting-styles")
      .then((r) => (r.ok ? r.json() : { settingStyles: [] }))
      .then((d) => {
        if (active) setRows(d.settingStyles || []);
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
    if (!name.trim()) return;
    setAdding(true);
    try {
      await fetch("/api/admin/setting-styles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          slug: name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-"),
        }),
      });
      setName("");
      void load();
    } finally {
      setAdding(false);
    }
  };

  const toggle = async (row: StyleRow) => {
    await fetch("/api/admin/setting-styles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, isVisible: !row.isVisible }),
    });
    setRows((prev) =>
      prev.map((r) =>
        r.id === row.id ? { ...r, isVisible: !row.isVisible } : r
      )
    );
  };

  const remove = async (row: StyleRow) => {
    if (!window.confirm(`Remove setting style "${row.name}"?`)) return;
    await fetch(`/api/admin/setting-styles?id=${row.id}`, { method: "DELETE" });
    setRows((prev) => prev.filter((r) => r.id !== row.id));
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="border-b border-border-pearl pb-5">
        <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
          Setting Styles
        </h1>
        <p className="mt-1 text-[13px] font-light text-muted">
          Control which setting styles appear in the homepage showcase and shop
          filters.
        </p>
      </div>

      <div className="space-y-6 rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm sm:p-8">
        <form onSubmit={handleAdd} className="flex flex-wrap gap-3">
          <input
            required
            placeholder="Style Name (e.g. Cathedral)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-w-52 flex-1 rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={adding}
            className="inline-flex items-center gap-2 rounded bg-plum-noir px-6 py-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-sm transition-colors hover:bg-velvet-noir disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Style
          </button>
        </form>

        <div className="border-t border-border-pearl pt-5">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Storefront Visibility ({rows.filter((r) => r.isVisible).length} of{" "}
            {rows.length} visible)
          </p>

          {loading ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse rounded bg-pearl" />
              ))}
            </div>
          ) : rows.length === 0 ? (
            <p className="py-10 text-center text-[13px] font-light text-muted">
              No setting styles added yet. Add a style above to get started.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 rounded-md border border-border-pearl bg-pearl/60 p-4 sm:grid-cols-2 md:grid-cols-3">
              {rows.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-2 rounded border border-border-pearl bg-pure-white px-3.5 py-2.5"
                >
                  <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 select-none">
                    <input
                      type="checkbox"
                      checked={s.isVisible}
                      onChange={() => toggle(s)}
                      className="h-4 w-4 accent-plum-noir"
                    />
                    <span className="truncate text-[13px] font-medium text-ink">
                      {s.name}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => remove(s)}
                    aria-label={`Delete ${s.name}`}
                    className="shrink-0 p-1 text-muted transition-colors hover:text-plum-noir"
                  >
                    <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
