"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

interface StyleRow {
  id: string;
  name: string;
  slug: string;
  isVisible: boolean;
}

export default function AdminSettingStylesPage() {
  const [rows, setRows] = useState<StyleRow[]>([]);
  const [name, setName] = useState("");

  const load = async () => {
    const res = await fetch("/api/admin/setting-styles");
    if (res.ok) {
      const data = await res.json();
      setRows(data.settingStyles || []);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/setting-styles")
      .then((r) => (r.ok ? r.json() : { settingStyles: [] }))
      .then((d) => {
        if (active) setRows(d.settingStyles || []);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/setting-styles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      }),
    });
    setName("");
    void load();
  };

  const toggle = async (row: StyleRow) => {
    await fetch("/api/admin/setting-styles", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id, isVisible: !row.isVisible }),
    });
    void load();
  };

  const remove = async (id: string) => {
    await fetch(`/api/admin/setting-styles?id=${id}`, { method: "DELETE" });
    void load();
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Catalog</p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Setting Styles
        </h1>
      </div>

      <form
        onSubmit={handleAdd}
        className="flex flex-wrap gap-3 border border-border-pearl bg-pearl p-5"
      >
        <input
          required
          placeholder="Style Name (e.g. Cathedral)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 min-w-52 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="bg-plum-noir px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
        >
          Add Style
        </button>
      </form>

      <ul className="divide-y divide-border-pearl border border-border-pearl">
        {rows.map((s) => (
          <li key={s.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-medium text-ink">{s.name}</p>
              <p className="text-xs text-muted">{s.slug}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => toggle(s)}
                className={`px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
                  s.isVisible
                    ? "bg-plum-noir text-pure-white"
                    : "border border-border-pearl text-muted"
                }`}
              >
                {s.isVisible ? "Visible" : "Hidden"}
              </button>
              <button
                type="button"
                onClick={() => remove(s.id)}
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
