"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Gem,
  PlusCircle,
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
  { label: "Add Product", href: "/admin/products/new", icon: PlusCircle },
  { label: "Collections", href: "/admin/collections", icon: FolderKanban },
  { label: "Setting Styles", href: "/admin/setting-styles", icon: Sparkles },
  { label: "Orders", href: "/admin/orders", icon: Package },
  { label: "Gold & FX Rates", href: "/admin/gold-rate", icon: TrendingUp },
  { label: "Promo Codes", href: "/admin/promo-codes", icon: Tag },
  { label: "Inquiries & Reviews", href: "/admin/inquiries", icon: MessageSquare },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Admins", href: "/admin/admins", icon: Users },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    setOpen(false);
    router.push("/admin/login");
    router.refresh();
  };

  const isLinkActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    if (href === "/admin/products") {
      return (
        pathname === "/admin/products" ||
        Boolean(
          pathname?.startsWith("/admin/products/") &&
            pathname !== "/admin/products/new"
        )
      );
    }
    if (href === "/admin/products/new") {
      return pathname === "/admin/products/new";
    }
    return Boolean(pathname?.startsWith(href));
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-velvet-noir text-pure-white shadow-xl border-r border-pure-white/10">
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-pure-white/10 p-6">
          <div>
            <p className="font-serif text-[18px] font-normal uppercase leading-tight tracking-wide text-pure-white">
              {BRAND_CONFIG.name}
            </p>
            <p className="mt-1 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-pure-white/60">
              Admin Panel
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="p-1 text-pure-white/70 transition-colors hover:text-pure-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5 stroke-[1.5]" />
          </button>
        </div>

        <nav className="mt-5 flex-1 space-y-0.5 overflow-y-auto custom-scrollbar pb-4">
          {ADMIN_LINKS.map(({ label, href, icon: Icon }) => {
            const active = isLinkActive(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 py-3 pr-6 text-[11px] font-medium uppercase tracking-[1.5px] transition-all duration-200 ${
                  active
                    ? "border-l-[3px] border-pure-white bg-pure-white/10 pl-[21px] text-pure-white"
                    : "border-l-[3px] border-transparent pl-6 text-pure-white/70 hover:bg-pure-white/5 hover:text-pure-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 stroke-[1.5]" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2.5 border-t border-pure-white/10 p-5">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center gap-3 rounded border border-pure-white/10 bg-pure-white/5 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-pure-white/75 transition-all duration-200 hover:border-pure-white/25 hover:bg-pure-white/10 hover:text-pure-white"
        >
          <ExternalLink className="h-3.5 w-3.5 stroke-[1.5]" />
          <span>View Storefront</span>
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-3 rounded border border-pure-white/10 bg-pure-white/5 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[1.5px] text-pure-white/75 transition-all duration-200 hover:border-pure-white/30 hover:bg-pure-white/15 hover:text-pure-white"
        >
          <LogOut className="h-4 w-4 stroke-[1.5]" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 w-full shrink-0 items-center justify-between border-b border-border-pearl bg-pure-white px-5 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          className="-ml-2 p-2 text-ink transition-colors hover:text-plum-noir"
        >
          <Menu className="h-5 w-5 stroke-[1.5]" />
        </button>
        <span className="font-serif text-[16px] uppercase tracking-[0.15em] text-ink">
          Admin Panel
        </span>
        <div className="w-9" />
      </header>

      {/* Desktop Fixed Rail */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-[240px]">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {open ? (
        <div
          className="fixed inset-0 z-50 flex bg-ink/50 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="h-dvh w-[240px] shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            {navContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
