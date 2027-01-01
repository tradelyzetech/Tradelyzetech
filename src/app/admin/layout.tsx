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
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8">{children}</div>
      </main>
    </div>
  );
}
