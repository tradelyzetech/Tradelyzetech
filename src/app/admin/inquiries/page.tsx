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

type InquiryTab = "all" | "custom" | "messages" | "reviews";

export default function AdminInquiriesPage() {
  const [tab, setTab] = useState<InquiryTab>("all");
  const [loading, setLoading] = useState(true);
  const [customOrders, setCustomOrders] = useState<CustomOrderRow[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);

  const load = async () => {
    try {
      const res = await fetch("/api/admin/inquiries");
      if (res.ok) {
        const data = await res.json();
        setCustomOrders(data.customOrders || []);
        setMessages(data.contactMessages || []);
        setReviews(data.reviews || []);
      }
    } finally {
      setLoading(false);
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
      })
      .finally(() => {
        if (active) setLoading(false);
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
    await load();
  };

  const totalCount = customOrders.length + messages.length + reviews.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 md:flex-row md:items-end">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Inquiries &amp; Reviews
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Review bespoke commissions, concierge messages, and collector
            reviews.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-md border border-border-pearl bg-pure-white p-1">
          {[
            { id: "all" as const, label: `All (${totalCount})` },
            { id: "custom" as const, label: `Bespoke (${customOrders.length})` },
            { id: "messages" as const, label: `Messages (${messages.length})` },
            { id: "reviews" as const, label: `Reviews (${reviews.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                tab === item.id
                  ? "bg-plum-noir text-pure-white"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4 rounded-lg border border-border-pearl bg-pure-white p-8 shadow-sm">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded bg-pearl" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {tab === "all" || tab === "custom" ? (
            <section className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
              <div className="border-b border-border-pearl bg-pearl/40 px-6 py-4">
                <h2 className="font-serif text-[22px] uppercase tracking-wide text-ink">
                  Bespoke Custom Orders ({customOrders.length})
                </h2>
              </div>
              {customOrders.length === 0 ? (
                <p className="px-6 py-10 text-center text-[13px] font-light text-muted">
                  No custom order inquiries yet.
                </p>
              ) : (
                <div className="divide-y divide-border-pearl">
                  {customOrders.map((c) => (
                    <div key={c.id} className="space-y-2 p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-ink">
                            {c.customerName} — {c.jewelryType}{" "}
                            <span className="text-muted">
                              ({c.budgetRange || "TBD"})
                            </span>
                          </p>
                          <p className="text-[12px] text-muted">
                            {c.customerEmail}
                          </p>
                        </div>
                        <select
                          value={c.status}
                          onChange={(e) =>
                            patch({
                              type: "custom-order",
                              id: c.id,
                              status: e.target.value,
                            })
                          }
                          className="rounded border border-border-pearl bg-pearl/40 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink focus:border-plum-noir focus:bg-pure-white focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="reviewing">Reviewing</option>
                          <option value="quoted">Quoted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                      {c.notes ? (
                        <p className="pt-1 text-[13px] leading-relaxed text-ink">
                          {c.notes}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : null}

          {tab === "all" || tab === "messages" ? (
            <section className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
              <div className="border-b border-border-pearl bg-pearl/40 px-6 py-4">
                <h2 className="font-serif text-[22px] uppercase tracking-wide text-ink">
                  Contact Messages ({messages.length})
                </h2>
              </div>
              {messages.length === 0 ? (
                <p className="px-6 py-10 text-center text-[13px] font-light text-muted">
                  No contact messages yet.
                </p>
              ) : (
                <div className="divide-y divide-border-pearl">
                  {messages.map((m) => (
                    <div key={m.id} className="space-y-2 p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-ink">
                            {m.name}{" "}
                            <span className="font-normal text-muted">
                              ({m.email})
                            </span>
                          </p>
                          {m.subject ? (
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-plum-noir">
                              {m.subject}
                            </p>
                          ) : null}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            patch({
                              type: "contact",
                              id: m.id,
                              isRead: !m.isRead,
                            })
                          }
                          className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                            m.isRead
                              ? "border border-border-pearl bg-pearl text-muted hover:text-ink"
                              : "bg-plum-noir text-pure-white hover:bg-velvet-noir"
                          }`}
                        >
                          {m.isRead ? "Read · Mark Unread" : "New · Mark Read"}
                        </button>
                      </div>
                      <p className="text-[13px] leading-relaxed text-muted">
                        {m.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : null}

          {tab === "all" || tab === "reviews" ? (
            <section className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
              <div className="border-b border-border-pearl bg-pearl/40 px-6 py-4">
                <h2 className="font-serif text-[22px] uppercase tracking-wide text-ink">
                  Reviews Moderation ({reviews.length})
                </h2>
              </div>
              {reviews.length === 0 ? (
                <p className="px-6 py-10 text-center text-[13px] font-light text-muted">
                  No reviews submitted yet.
                </p>
              ) : (
                <div className="divide-y divide-border-pearl">
                  {reviews.map((r) => (
                    <div
                      key={r.id}
                      className="flex flex-wrap items-center justify-between gap-4 p-6"
                    >
                      <div className="max-w-2xl">
                        <p className="font-medium text-ink">
                          {r.userName}{" "}
                          <span className="ml-1 text-[12px] text-plum-noir">
                            {"★".repeat(Math.max(0, Math.min(5, r.rating)))}{" "}
                            ({r.rating}/5)
                          </span>
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">
                          {r.reviewText || "No written comment."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          patch({
                            type: "review",
                            id: r.id,
                            isApproved: !r.isApproved,
                          })
                        }
                        className={`rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                          r.isApproved
                            ? "bg-plum-noir text-pure-white hover:bg-velvet-noir"
                            : "border border-border-pearl bg-pearl text-muted hover:border-plum-noir hover:text-plum-noir"
                        }`}
                      >
                        {r.isApproved ? "Approved" : "Approve"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
