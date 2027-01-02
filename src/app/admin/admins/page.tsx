"use client";

import { useEffect, useState } from "react";
import { Send, Trash2 } from "lucide-react";

interface AdminRow {
  id: string;
  email: string;
  role: string;
}

export default function AdminUsersPage() {
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentId, setCurrentId] = useState<string>("");
  const [email, setEmail] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [pendingDelete, setPendingDelete] = useState<AdminRow | null>(null);
  const [confirmText, setConfirmText] = useState("");

  const load = async () => {
    try {
      const res = await fetch("/api/admin/admins");
      if (res.ok) {
        const data = await res.json();
        setAdmins(data.admins || []);
        setCurrentId(data.currentAdminId || "");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/admins")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d) return;
        setAdmins(d.admins || []);
        setCurrentId(d.currentAdminId || "");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdding(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) setError(data?.error || "Could not add admin.");
      else {
        setEmail("");
        showToast("Admin added successfully.");
        await load();
      }
    } finally {
      setAdding(false);
    }
  };

  const confirmRemove = async () => {
    if (!pendingDelete || confirmText !== "REMOVE") return;
    const target = pendingDelete;
    setPendingDelete(null);
    setConfirmText("");
    setError(null);
    const res = await fetch(`/api/admin/admins?id=${target.id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) setError(data?.error || "Could not remove admin.");
    else {
      showToast("Admin access removed.");
      await load();
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 md:flex-row md:items-center">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Admins
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Manage authorized administrator access for this dashboard.
          </p>
        </div>

        <form onSubmit={handleAdd} className="flex w-full gap-2 md:w-auto">
          <input
            required
            type="email"
            placeholder="new-admin@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border border-border-pearl bg-pure-white px-4 py-2.5 text-[13px] text-ink focus:border-plum-noir focus:outline-none md:w-64"
          />
          <button
            type="submit"
            disabled={adding || !email.trim()}
            className="inline-flex shrink-0 items-center gap-2 rounded bg-plum-noir px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-sm transition-colors hover:bg-velvet-noir disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            Add Admin
          </button>
        </form>
      </div>

      {error ? (
        <div className="rounded border border-plum-noir/25 bg-pure-white px-4 py-3 text-[13px] text-plum-noir">
          {error}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
        {loading ? (
          <div className="space-y-4 p-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded bg-pearl" />
            ))}
          </div>
        ) : admins.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl/50">
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Email Address
                  </th>
                  <th className="p-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Role
                  </th>
                  <th className="p-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-pearl text-[13px] text-ink">
                {admins.map((a) => (
                  <tr key={a.id} className="transition-colors hover:bg-pearl/35">
                    <td className="p-5 font-medium text-ink">{a.email}</td>
                    <td className="p-5">
                      <span className="rounded-full border border-border-pearl bg-pearl px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-plum-noir">
                        {a.role}
                      </span>
                    </td>
                    <td className="p-5 text-center">
                      {a.id !== currentId ? (
                        <button
                          type="button"
                          onClick={() => {
                            setPendingDelete(a);
                            setConfirmText("");
                          }}
                          aria-label={`Remove ${a.email}`}
                          className="rounded p-2 text-muted transition-colors hover:bg-pearl hover:text-plum-noir"
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" />
                        </button>
                      ) : (
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-plum-noir">
                          You
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-20 text-center text-[14px] font-light text-muted">
            No admin users found.
          </div>
        )}
      </div>

      {pendingDelete ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-lg border border-border-pearl bg-pure-white p-6 shadow-xl">
            <h3 className="mb-2 font-serif text-[24px] leading-tight text-plum-noir">
              Remove Admin Access?
            </h3>
            <p className="mb-5 text-[13px] font-light leading-relaxed text-muted">
              <strong className="font-semibold text-ink">
                {pendingDelete.email}
              </strong>{" "}
              will immediately lose access to the TradeLyze Admin Panel.
            </p>
            <div className="mb-6">
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                Type REMOVE to confirm
              </label>
              <input
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="REMOVE"
                className="w-full rounded border border-border-pearl bg-pearl/40 px-4 py-2.5 text-[13px] text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setPendingDelete(null);
                  setConfirmText("");
                }}
                className="rounded px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink hover:bg-pearl"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={confirmText !== "REMOVE"}
                onClick={confirmRemove}
                className="rounded bg-plum-noir px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-pure-white hover:bg-velvet-noir disabled:opacity-40"
              >
                Confirm Remove
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded border border-pure-white/20 bg-velvet-noir px-5 py-3.5 text-[13px] tracking-wide text-pure-white shadow-xl">
          <span className="h-2 w-2 rounded-full bg-pure-white" />
          <span>{toast}</span>
        </div>
      ) : null}
    </div>
  );
}
