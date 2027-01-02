"use client";

import { useCallback, useSyncExternalStore } from "react";
import { X } from "lucide-react";

const STORAGE_KEY = "tlzPromoBannerDismissed";

const listeners = new Set<() => void>();

function subscribeBanner(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getDismissedSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

const DEFAULT_TRUST_SLIDES = [
  {
    id: "us-ca-shipping",
    prefix: "Complimentary Gift Wrapping & Insured USA & Canada Shipping",
    highlight: "IGI & GIA Certified",
    suffix: "",
  },
  {
    id: "us-ca-returns",
    prefix: "Free 30-Day Hassle-Free Returns &",
    highlight: "Lifetime Manufacturing Warranty",
    suffix: "",
  },
  {
    id: "currency-notice",
    prefix: "Seamless Checkout in USD & CAD",
    highlight: "Free Shipping Over $500 USD",
    suffix: "",
  },
] as const;

export function AnnouncementBanner() {
  const isDismissed = useSyncExternalStore(
    subscribeBanner,
    getDismissedSnapshot,
    () => false
  );

  const handleDismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
    listeners.forEach((listener) => listener());
  }, []);

  if (isDismissed) return null;

  const renderSlideGroup = (groupKey: string) => (
    <div key={groupKey} className="flex items-center shrink-0">
      {DEFAULT_TRUST_SLIDES.map((slide) => (
        <div
          key={`${groupKey}-${slide.id}`}
          className="flex items-center shrink-0 px-6 sm:px-10"
        >
          <p className="text-[10px] sm:text-[11px] font-inter font-normal text-pearl uppercase tracking-[1.8px] whitespace-nowrap">
            {slide.prefix} &bull;{" "}
            <span className="font-medium text-pure-white">
              {slide.highlight}
            </span>
            {slide.suffix}
          </p>
          <span
            className="ml-6 sm:ml-10 w-1 h-1 rotate-45 bg-pure-white/75 inline-block shrink-0"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-plum-noir text-pure-white py-2 relative overflow-hidden border-b border-pure-white/20 select-none">
      {/* Continuous seamless right-to-left scrolling marquee (duplicated twice for infinite loop) */}
      <div className="animate-announcement-marquee items-center">
        {renderSlideGroup("track-a")}
        {renderSlideGroup("track-b")}
      </div>

      {/* Solid backing behind dismiss button + left fade shim so text fades before hitting X */}
      <div className="pointer-events-none absolute right-10 top-0 bottom-0 w-10 bg-gradient-to-l from-plum-noir to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-10 flex items-center justify-center bg-plum-noir z-10">
        <button
          type="button"
          onClick={handleDismiss}
          className="p-1 text-pearl/75 hover:text-pure-white transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
