"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { CollectionView } from "@/lib/catalog";
import type { SearchTrendingItem } from "./SearchOverlay";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { WhatsAppButton } from "./WhatsAppButton";

interface StorefrontChromeProps {
  collections: CollectionView[];
  trendingProducts: SearchTrendingItem[];
  children: ReactNode;
}

export function StorefrontChrome({
  collections,
  trendingProducts,
  children,
}: StorefrontChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-svh flex-col bg-pure-white text-ink">
      <Navbar collections={collections} trendingProducts={trendingProducts} />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <WhatsAppButton />
    </div>
  );
}
