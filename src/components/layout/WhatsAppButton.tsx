"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TradeLyze concierge on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-plum-noir px-4 py-3 text-pure-white shadow-lg ring-1 ring-pure-white/15 hover:bg-velvet-noir transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline text-[11px] font-medium uppercase tracking-[0.18em]">
        Concierge
      </span>
    </a>
  );
}
