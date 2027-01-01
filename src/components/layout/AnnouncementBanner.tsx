"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

interface AnnouncementBannerProps {
  text?: string;
  href?: string;
}

export function AnnouncementBanner({
  text = "Complimentary insured express delivery across USA & Canada on orders over $500",
  href = "/shop",
}: AnnouncementBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !text) return null;

  return (
    <div className="relative bg-plum-noir text-pure-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-10 py-2.5 text-center">
        <Link
          href={href}
          className="text-[11px] font-medium uppercase tracking-[0.2em] hover:opacity-85 transition-opacity"
        >
          {text}
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-pure-white/75 hover:text-pure-white transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
