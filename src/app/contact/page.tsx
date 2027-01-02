import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import ContactClient from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: `Contact Concierge | ${BRAND_CONFIG.name}`,
  description: `Questions about engagement rings, insured USA & Canada shipping, resizing, or custom designs? Contact the ${BRAND_CONFIG.name} concierge.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
