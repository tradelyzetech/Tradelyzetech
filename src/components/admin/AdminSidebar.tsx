"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Gem,
  FolderKanban,
  Sparkles,
  TrendingUp,
  Package,
  Tag,
  MessageSquare,
  BarChart3,
  Users,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const ADMIN_LINKS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Gem },
  { label: "Collections", href: "/admin/collections", icon: FolderKanban },
  { label: "Setting Styles", href: "/admin/setting-styles", icon: Sparkles },
  { label: "Gold & FX Rates", href: "/admin/gold-rate", icon: TrendingUp },
  { label: "Orders", href: "/admin/orders", icon: Package },
  { label: "Promo Codes", href: "/admin/promo-codes", icon: Tag },
  { label: "Inquiries & Reviews", href: "/admin/inquiries", icon: MessageSquare },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Admins", href: "/admin/admins", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-velvet-noir text-pure-white">
      <div className="flex items-center justify-between border-b border-pure-white/10 px-6 py-5">
        <div>
          <p className="font-serif text-2xl font-medium tracking-[0.06em]">
            {BRAND_CONFIG.name}
          </p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-pure-white/60">
            Admin Atelier
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="p-1 text-pure-white/70 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
        {ADMIN_LINKS.map(({ label, href, icon: Icon }) => {
          const active =
            href === "/admin" ? pathname === "/admin" : pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "bg-pure-white text-velvet-noir"
                  : "text-pure-white/75 hover:bg-pure-white/10 hover:text-pure-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-pure-white/10 p-4 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2.5 px-3 py-2 text-xs text-pure-white/70 hover:text-pure-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>View Storefront</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2.5 px-3 py-2 text-xs text-pure-white/75 hover:text-pure-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-border-pearl bg-pure-white px-4 py-3 lg:hidden">
        <span className="font-serif text-xl text-plum-noir">
          {BRAND_CONFIG.name} Admin
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          className="p-1.5 text-ink"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Desktop */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:block lg:w-64">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {open ? (
        <div
          className="fixed inset-0 z-50 flex bg-ink/50 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="w-64 h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
