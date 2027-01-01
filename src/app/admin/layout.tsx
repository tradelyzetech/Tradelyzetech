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
    <div className="min-h-svh bg-pure-white text-ink">
      <AdminSidebar />
      <main className="lg:pl-64">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">{children}</div>
      </main>
    </div>
  );
}
