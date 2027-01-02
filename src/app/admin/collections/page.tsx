"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";

interface CollectionRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  coverImageUrl: string | null;
  isActive: boolean;
  sortOrder: number;
}

export default function AdminCollectionsPage() {
  const [rows, setRows] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [isActive, setIsActive] = useState(true);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/collections");
      if (res.ok) {
        const data = await res.json();
        setRows(data.collections || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/collections")
      .then((r) => (r.ok ? r.json() : { collections: [] }))
      .then((d) => {
        if (active) setRows(d.collections || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          description: description || undefined,
          coverImageUrl: coverImageUrl || null,
          isActive,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to create collection.");
      } else {
        setName("");
        setSlug("");
        setDescription("");
        setCoverImageUrl("");
        setIsActive(true);
        setShowForm(false);
        void load();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row: CollectionRow) => {
    if (
      !window.confirm(
        `Are you sure you want to delete "${row.name}"? This removes it from product listings.`
      )
    ) {
      return;
    }
    setDeletingId(row.id);
    try {
      await fetch(`/api/admin/collections?id=${row.id}`, { method: "DELETE" });
      setRows((prev) => prev.filter((c) => c.id !== row.id));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Collections
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Manage curated jewelry collections and group pieces for discovery.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowForm((prev) => !prev);
            setError(null);
          }}
          className="inline-flex items-center justify-center gap-2 rounded bg-plum-noir px-5 py-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir"
        >
          {showForm ? (
            <>
              <X className="h-3.5 w-3.5" />
              Cancel
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add Collection
            </>
          )}
        </button>
      </div>

      {showForm ? (
        <form
          onSubmit={handleCreate}
          className="space-y-5 rounded-lg border border-border-pearl bg-pure-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="font-serif text-[22px] font-normal uppercase tracking-wide text-ink">
            New Collection
          </h2>
          {error ? (
            <div className="rounded border border-plum-noir/25 bg-pearl px-4 py-3 text-[13px] text-plum-noir">
              {error}
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Collection Name *
              </label>
              <input
                required
                placeholder="e.g. Bridal Solitaires"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                URL Slug (optional)
              </label>
              <input
                placeholder="bridal-solitaires"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 font-mono text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Cover Image URL (optional)
              </label>
              <input
                placeholder="https://ik.imagekit.io/..."
                value={coverImageUrl}
                onChange={(e) => setCoverImageUrl(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Description (optional)
              </label>
              <textarea
                rows={2}
                placeholder="Short editorial description shown on collection views."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-md border border-border-pearl bg-pearl/40 px-4 py-3 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-pearl pt-5">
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
              <span className="text-[13px] text-ink">Active in storefront</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="rounded bg-plum-noir px-7 py-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-md transition-colors hover:bg-velvet-noir disabled:opacity-50"
            >
              {saving ? "Creating..." : "Create Collection"}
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
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl/50">
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Cover
                  </th>
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Name &amp; Slug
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
                {rows.map((c) => (
                  <tr key={c.id} className="transition-colors hover:bg-pearl/35">
                    <td className="p-5">
                      <div className="h-[50px] w-[80px] overflow-hidden rounded-md border border-border-pearl bg-pearl">
                        {c.coverImageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={c.coverImageUrl}
                            alt={c.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] font-medium text-muted">
                            No Img
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="text-[14px] font-medium text-ink">
                        {c.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-muted">
                        /{c.slug}
                      </div>
                      {c.description ? (
                        <div className="mt-1 max-w-md truncate text-[12px] text-muted">
                          {c.description}
                        </div>
                      ) : null}
                    </td>
                    <td className="p-5 text-center">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                          c.isActive
                            ? "bg-plum-noir text-pure-white"
                            : "border border-border-pearl bg-pearl text-muted"
                        }`}
                      >
                        {c.isActive ? "Active" : "Hidden"}
                      </span>
                    </td>
                    <td className="p-5 text-center">
                      <button
                        type="button"
                        onClick={() => handleDelete(c)}
                        disabled={deletingId === c.id}
                        aria-label={`Delete ${c.name}`}
                        className="rounded p-2 text-muted transition-colors hover:bg-pearl hover:text-plum-noir disabled:opacity-50"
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
              No Collections Found
            </h3>
            <p className="mb-6 max-w-[340px] text-[14px] font-light text-muted">
              Create your first collection to curate products across the
              storefront.
            </p>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded bg-plum-noir px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow transition-colors hover:bg-velvet-noir"
            >
              Add First Collection
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
