import type { Metadata } from "next";
import { Suspense } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import ResetPasswordClient from "@/components/account/ResetPasswordClient";

export const metadata: Metadata = {
  title: `Reset Password | ${BRAND_CONFIG.name}`,
  description: `Recover access to your ${BRAND_CONFIG.name} account.`,
};

export default function ResetPasswordPage() {
  return (
    <div className="w-full min-h-[70svh] bg-pearl flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="text-ink font-inter text-sm tracking-wider uppercase animate-pulse">
            Loading...
          </div>
        }
      >
        <ResetPasswordClient />
      </Suspense>
    </div>
  );
}
