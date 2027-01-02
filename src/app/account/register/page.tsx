import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import RegisterClient from "@/components/account/RegisterClient";

export const metadata: Metadata = {
  title: `Create Account | ${BRAND_CONFIG.name}`,
  description: `Create a ${BRAND_CONFIG.name} client account to track orders and save invoices.`,
};

export default function AccountRegisterPage() {
  return (
    <div className="w-full min-h-[70svh] bg-pearl flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <RegisterClient />
    </div>
  );
}
