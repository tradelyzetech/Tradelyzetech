"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

interface AdminRow {
  id: string;
  email: string;
  role: string;
}

export default function AdminUsersPage() {
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [currentId, setCurrentId] = useState<string>("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    const res = await fetch("/api/admin/admins");
    if (res.ok) {
      const data = await res.json();
      setAdmins(data.admins || []);
      setCurrentId(data.currentAdminId || "");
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
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/admins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (!res.ok) setError(data?.error || "Could not add admin.");
    else {
      setEmail("");
      void load();
    }
  };

  const remove = async (id: string) => {
    setError(null);
    const res = await fetch(`/api/admin/admins?id=${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) setError(data?.error || "Could not remove admin.");
    else void load();
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Access Control
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Admin Users
        </h1>
      </div>

      <form
        onSubmit={handleAdd}
        className="flex flex-wrap gap-3 border border-border-pearl bg-pearl p-5"
      >
        <input
          required
          type="email"
          placeholder="new-admin@domain.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 min-w-52 border border-border-pearl bg-pure-white px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="bg-plum-noir px-6 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
        >
          Add Admin
        </button>
        {error ? <p className="w-full text-xs text-plum-noir">{error}</p> : null}
      </form>

      <ul className="divide-y divide-border-pearl border border-border-pearl">
        {admins.map((a) => (
          <li key={a.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-medium text-ink">{a.email}</p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                {a.role}
              </p>
            </div>
            {a.id !== currentId ? (
              <button
                type="button"
                onClick={() => remove(a.id)}
                className="p-1.5 text-muted hover:text-plum-noir"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            ) : (
              <span className="text-[10px] uppercase tracking-[0.16em] text-plum-noir">
                You
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
