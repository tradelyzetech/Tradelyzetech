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
      title="Chat with Concierge on WhatsApp"
      className="fixed bottom-24 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-plum-noir text-pure-white shadow-lg ring-1 ring-pure-white/15 hover:bg-velvet-noir transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  );
}
