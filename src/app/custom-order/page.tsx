import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import CustomOrderClient from "@/components/custom-order/CustomOrderClient";

export const metadata: Metadata = {
  title: `Custom Bespoke Design | ${BRAND_CONFIG.name}`,
  description: `Design a bespoke lab-grown diamond piece with ${BRAND_CONFIG.name}. Share inspiration photos and receive a complimentary 3D CAD quote within 48 hours.`,
  alternates: { canonical: "/custom-order" },
};

export default function CustomOrderPage() {
  return <CustomOrderClient />;
}
