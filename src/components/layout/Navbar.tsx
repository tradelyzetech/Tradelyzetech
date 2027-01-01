"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Globe2,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { CURRENCIES, type SupportedCountry } from "@/config/currency";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { SearchOverlay } from "./SearchOverlay";

const NAV_LINKS = [
  { label: "Rings", href: "/shop?category=Rings" },
  { label: "Earrings", href: "/shop?category=Earrings" },
  { label: "Necklaces", href: "/shop?category=Necklaces" },
  { label: "Bracelets", href: "/shop?category=Bracelets" },
  { label: "Bespoke", href: "/custom-order" },
  { label: "Our Craft", href: "/our-craft" },
];

export function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const { country, currency, setCountry } = useCurrency();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCountryChange = (next: SupportedCountry) => {
    setCountry(next);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border-pearl bg-pure-white/95 backdrop-blur-md">
        <div className="w-full flex h-18 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Left: Mobile menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="p-1.5 text-ink lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <Link
              href="/"
              className="font-serif text-2xl sm:text-3xl font-medium tracking-[0.06em] text-plum-noir hover:opacity-85 transition-opacity"
            >
              {BRAND_CONFIG.name}
            </Link>
          </div>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink hover:text-plum-noir transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-plum-noir hover:after:w-full after:transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Currency + Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex items-center gap-1.5 border border-border-pearl px-2.5 py-1.5 text-[11px] font-medium text-ink">
              <Globe2 className="h-3.5 w-3.5 text-plum-noir" />
              <select
                aria-label="Select shipping country and currency"
                value={country}
                onChange={(e) =>
                  handleCountryChange(e.target.value as SupportedCountry)
                }
                className="bg-transparent text-[11px] font-medium uppercase tracking-[0.1em] text-ink focus:outline-none cursor-pointer"
              >
                <option value="US">{CURRENCIES.US.label}</option>
                <option value="CA">{CURRENCIES.CA.label}</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewelry"
              className="p-2 text-ink hover:text-plum-noir transition-colors"
            >
              <Search className="h-4.5 w-4.5" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden sm:inline-flex p-2 text-ink hover:text-plum-noir transition-colors"
            >
              <Heart className="h-4.5 w-4.5" />
            </Link>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:inline-flex p-2 text-ink hover:text-plum-noir transition-colors"
            >
              <User className="h-4.5 w-4.5" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag (${itemCount} items)`}
              className="relative inline-flex items-center gap-1.5 p-2 text-ink hover:text-plum-noir transition-colors"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {itemCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-plum-noir px-1 text-[10px] font-semibold text-pure-white">
                  {itemCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen ? (
          <div className="border-t border-border-pearl bg-pure-white px-4 sm:px-6 py-6 lg:hidden">
            <nav className="flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-xs font-medium uppercase tracking-[0.2em] text-ink hover:text-plum-noir"
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-px bg-border-pearl my-2" />
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  Currency ({currency})
                </span>
                <div className="inline-flex border border-border-pearl">
                  {(["US", "CA"] as SupportedCountry[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleCountryChange(code)}
                      className={`px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                        country === code
                          ? "bg-plum-noir text-pure-white"
                          : "bg-pure-white text-ink hover:bg-pearl"
                      }`}
                    >
                      {CURRENCIES[code].currency}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-6 pt-2">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink"
                >
                  <Heart className="h-4 w-4 text-plum-noir" />
                  Wishlist
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink"
                >
                  <User className="h-4 w-4 text-plum-noir" />
                  Account
                </Link>
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
