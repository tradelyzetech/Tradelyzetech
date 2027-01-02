import type { Metadata } from "next";
import { Suspense } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import LoginClient from "@/components/account/LoginClient";

export const metadata: Metadata = {
  title: `Sign In | ${BRAND_CONFIG.name}`,
  description: `Sign in to your ${BRAND_CONFIG.name} client account.`,
};

export default function AccountLoginPage() {
  return (
    <div className="w-full min-h-[70svh] bg-pearl flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="text-ink font-inter text-sm tracking-wider uppercase animate-pulse">
            Loading...
          </div>
        }
      >
        <LoginClient />
      </Suspense>
    </div>
  );
}
