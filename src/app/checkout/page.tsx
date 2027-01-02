import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import CheckoutClient from "@/components/checkout/CheckoutClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `Secure Checkout | ${BRAND_CONFIG.name}`,
  description: `Complete your certified lab-grown diamond jewelry order in USD or CAD with insured USA & Canada shipping.`,
  alternates: { canonical: "/checkout" },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
