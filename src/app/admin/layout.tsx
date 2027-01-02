"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthPage =
    pathname === "/admin/login" || pathname === "/admin/reset-password";

  if (isAuthPage) {
    return <div className="min-h-svh bg-pearl text-ink">{children}</div>;
  }

  return (
    <div className="min-h-svh bg-pearl text-ink">
      <AdminSidebar />
      <main className="lg:pl-[240px]">
        <div className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 md:px-10 md:py-10 lg:px-12 lg:py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
