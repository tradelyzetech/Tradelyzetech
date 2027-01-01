"use client";

import { useState } from "react";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Unable to send message.");
      } else {
        setSent(true);
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending message.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16">
      <div className="text-center mb-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
          Private Concierge
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-light text-ink">
          Contact Our Atelier
        </h1>
        <p className="mt-3 text-sm text-muted">
          Direct assistance for USA &amp; Canada clients on sizing, grading, and
          custom jewelry.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_280px]">
        {sent ? (
          <div className="flex flex-col items-center justify-center border border-border-pearl bg-pearl p-10 text-center">
            <CheckCircle2 className="h-10 w-10 text-plum-noir mb-4" />
            <h2 className="font-serif text-3xl text-ink">Message Received</h2>
            <p className="mt-2 text-sm text-muted">
              Thank you — our concierge team will respond shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                placeholder="Phone (Optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
              <input
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="How may we help you?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border border-border-pearl px-4 py-3 text-sm focus:border-plum-noir focus:outline-none"
            />
            {error ? <p className="text-xs text-plum-noir">{error}</p> : null}
            <button
              type="submit"
              disabled={sending}
              className="bg-plum-noir px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-pure-white hover:bg-velvet-noir transition-colors disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}

        <aside className="h-fit border border-border-pearl bg-pearl p-6 space-y-5 text-sm">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-plum-noir">
              Email
            </p>
            <p className="mt-1 text-muted">{BRAND_CONFIG.contact.email}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-plum-noir">
              WhatsApp Concierge
            </p>
            <p className="mt-1 text-muted">+91 8320574683</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-plum-noir py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Now
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
