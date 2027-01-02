import type { Metadata } from "next";
import { Suspense } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import TrackOrderClient from "@/components/track/TrackOrderClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `Track Your Order | ${BRAND_CONFIG.name}`,
  description: `Track your ${BRAND_CONFIG.name} lab-grown diamond jewelry order from studio crafting and IGI certification through insured USA & Canada delivery.`,
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <div className="w-full bg-pure-white text-ink">
      <Suspense
        fallback={
          <div className="py-24 text-center font-inter text-[12px] uppercase tracking-[1.8px] text-muted">
            Loading Order Tracker...
          </div>
        }
      >
        <TrackOrderClient />
      </Suspense>
    </div>
  );
}
