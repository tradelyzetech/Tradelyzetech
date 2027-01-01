"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

interface CollectionRow {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
}

export default function AdminCollectionsPage() {
  const [rows, setRows] = useState<CollectionRow[]>([]);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/admin/collections");
    if (res.ok) {
      const data = await res.json();
      setRows(data.collections || []);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/collections")
      .then((r) => (r.ok ? r.json() : { collections: [] }))
      .then((d) => {
        if (active) setRows(d.collections || []);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      }),
    });
    const data = await res.json();
    if (!res.ok) setError(data?.error || "Failed.");
    else {
      setName("");
      setSlug("");
      void load();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/collections?id=${id}`, { method: "DELETE" });
    void load();
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">Catalog</p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">Collections</h1>
      </div>

      <form
        onSubmit={handleCreate}
        className="flex flex-wrap gap-3 border border-border-pearl bg-pearl p-5"
      >
        <input
          required
          placeholder="Collection Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 min-w-48 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm"
        />
        <input
          placeholder="slug (optional)"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className="flex-1 min-w-40 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="bg-plum-noir px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
        >
          Add Collection
        </button>
        {error ? <p className="w-full text-xs text-plum-noir">{error}</p> : null}
      </form>

      <ul className="divide-y divide-border-pearl border border-border-pearl">
        {rows.map((c) => (
          <li key={c.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-medium text-ink">{c.name}</p>
              <p className="text-xs text-muted">/{c.slug}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(c.id)}
              aria-label={`Delete ${c.name}`}
              className="p-2 text-muted hover:text-plum-noir"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
