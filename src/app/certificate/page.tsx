import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import CertificatePortal from "@/components/certificate/CertificatePortal";

export const metadata: Metadata = {
  title: `IGI & GIA Diamond Certification | ${BRAND_CONFIG.name}`,
  description: `Explore our interactive Sample IGI Diamond Report walkthrough, verify report numbers online with IGI or GIA, and learn what paperwork arrives with every ${BRAND_CONFIG.name} order.`,
  alternates: { canonical: "/certificate" },
};

export default function CertificatePage() {
  return (
    <div className="w-full bg-pure-white overflow-x-clip">
      <CertificatePortal />
    </div>
  );
}
