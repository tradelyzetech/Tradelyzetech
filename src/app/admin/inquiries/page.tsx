"use client";

import { useEffect, useState } from "react";

interface CustomOrderRow {
  id: string;
  customerName: string;
  customerEmail: string;
  jewelryType: string;
  budgetRange: string | null;
  status: string;
  notes: string | null;
}

interface MessageRow {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  isRead: boolean;
}

interface ReviewRow {
  id: string;
  userName: string;
  rating: number;
  reviewText: string | null;
  isApproved: boolean;
}

export default function AdminInquiriesPage() {
  const [customOrders, setCustomOrders] = useState<CustomOrderRow[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);

  const load = async () => {
    const res = await fetch("/api/admin/inquiries");
    if (res.ok) {
      const data = await res.json();
      setCustomOrders(data.customOrders || []);
      setMessages(data.contactMessages || []);
      setReviews(data.reviews || []);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/inquiries")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d) return;
        setCustomOrders(d.customOrders || []);
        setMessages(d.contactMessages || []);
        setReviews(d.reviews || []);
      });
    return () => {
      active = false;
    };
  }, []);

  const patch = async (payload: Record<string, unknown>) => {
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    void load();
  };

  return (
    <div className="space-y-10">
      <div className="border-b border-border-pearl pb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Client Care
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Inquiries &amp; Reviews
        </h1>
      </div>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink">
          Bespoke Custom Orders ({customOrders.length})
        </h2>
        {customOrders.length === 0 ? (
          <p className="text-sm text-muted">No custom order inquiries yet.</p>
        ) : (
          customOrders.map((c) => (
            <div key={c.id} className="border border-border-pearl p-5 space-y-2">
              <div className="flex items-center justify-between gap-4">
                <p className="font-medium text-ink">
                  {c.customerName} — {c.jewelryType} ({c.budgetRange || "TBD"})
                </p>
                <select
                  value={c.status}
                  onChange={(e) =>
                    patch({ type: "custom-order", id: c.id, status: e.target.value })
                  }
                  className="border border-border-pearl px-2.5 py-1 text-xs uppercase"
                >
                  <option value="new">New</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="quoted">Quoted</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <p className="text-xs text-muted">{c.customerEmail}</p>
              {c.notes ? <p className="text-sm text-ink">{c.notes}</p> : null}
            </div>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink">
          Contact Messages ({messages.length})
        </h2>
        {messages.length === 0 ? (
          <p className="text-sm text-muted">No messages yet.</p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="border border-border-pearl p-5 space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-medium text-ink">
                  {m.name} ({m.email})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    patch({ type: "contact", id: m.id, isRead: !m.isRead })
                  }
                  className="text-[11px] uppercase tracking-[0.14em] text-plum-noir underline"
                >
                  {m.isRead ? "Mark Unread" : "Mark Read"}
                </button>
              </div>
              <p className="text-sm text-muted">{m.message}</p>
            </div>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-ink">
          Reviews Moderation ({reviews.length})
        </h2>
        {reviews.length === 0 ? (
          <p className="text-sm text-muted">No reviews submitted yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="border border-border-pearl p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium text-ink">
                  {r.userName} · {r.rating}/5
                </p>
                <p className="text-sm text-muted">{r.reviewText}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  patch({ type: "review", id: r.id, isApproved: !r.isApproved })
                }
                className={`px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] ${
                  r.isApproved
                    ? "bg-plum-noir text-pure-white"
                    : "border border-border-pearl text-muted"
                }`}
              >
                {r.isApproved ? "Approved" : "Approve"}
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
