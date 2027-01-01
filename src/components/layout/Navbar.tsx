"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronDown,
  Globe2,
} from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { CURRENCIES, type SupportedCountry } from "@/config/currency";
import {
  DIAMOND_SHAPE_CATALOG,
  METAL_SWATCH_PREVIEW,
  NAV_CATEGORIES,
} from "@/lib/constants";
import { useCart } from "@/components/providers/CartProvider";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { MediaImage } from "@/components/media/MediaImage";
import { SearchOverlay } from "./SearchOverlay";

const ENGAGEMENT_STYLES = [
  { name: "Solitaire (4 Prong)", slug: "4-prong" },
  { name: "Halo", slug: "halo" },
  { name: "Hidden Halo", slug: "hidden-halo" },
  { name: "Bezel", slug: "bezel" },
  { name: "Cathedral", slug: "cathedral" },
  { name: "Knife Edge", slug: "knife-edge" },
  { name: "Micro Pavé", slug: "micro-pave" },
];

const DISCOVER_GROUPS = [
  {
    heading: "Our Maison",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Lab-Grown", href: "/why-lab-grown" },
      { label: "Our Craft", href: "/our-craft" },
    ],
  },
  {
    heading: "Client Guides",
    links: [
      { label: "Diamond & Metal Guide", href: "/learn" },
      { label: "IGI & GIA Reports", href: "/certificate" },
      { label: "Ring Size Guide", href: "/size-guide" },
      { label: "Jewelry Care", href: "/care" },
    ],
  },
];

type OpenMenu = "jewelry" | "engagement" | "discover" | null;

export function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const { country, currency, setCountry } = useCurrency();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [preview, setPreview] = useState<{ image: string; label: string }>({
    image: NAV_CATEGORIES[0].image,
    label: NAV_CATEGORIES[0].name,
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 160);
  };

  const openPanel = (menu: Exclude<OpenMenu, null>, image?: string, label?: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(menu);
    if (image && label) setPreview({ image, label });
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b border-border-pearl bg-pure-white/95 backdrop-blur-md"
        onMouseLeave={scheduleClose}
      >
        <div className="flex h-20 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Left: Mobile toggle + Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="p-1.5 text-ink lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link
              href="/"
              className="font-serif text-2xl sm:text-3xl font-medium uppercase tracking-[0.14em] text-plum-noir hover:opacity-85 transition-opacity"
            >
              {BRAND_CONFIG.name}
            </Link>
          </div>

          {/* Center: Mega-Menu Triggers */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            <button
              type="button"
              onMouseEnter={() =>
                openPanel("jewelry", NAV_CATEGORIES[0].image, NAV_CATEGORIES[0].name)
              }
              onClick={() => setOpenMenu(openMenu === "jewelry" ? null : "jewelry")}
              className={`inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                openMenu === "jewelry" ? "text-plum-noir" : "text-ink hover:text-plum-noir"
              }`}
            >
              Jewelry <ChevronDown className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onMouseEnter={() =>
                openPanel("engagement", DIAMOND_SHAPE_CATALOG[2].image, "Engagement Rings")
              }
              onClick={() =>
                setOpenMenu(openMenu === "engagement" ? null : "engagement")
              }
              className={`inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                openMenu === "engagement" ? "text-plum-noir" : "text-ink hover:text-plum-noir"
              }`}
            >
              Engagement <ChevronDown className="h-3.5 w-3.5" />
            </button>

            <Link
              href="/custom-order"
              onMouseEnter={scheduleClose}
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink hover:text-plum-noir transition-colors"
            >
              Bespoke
            </Link>

            <Link
              href="/offers"
              onMouseEnter={scheduleClose}
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink hover:text-plum-noir transition-colors"
            >
              Offers
            </Link>

            <button
              type="button"
              onMouseEnter={() =>
                openPanel("discover", METAL_SWATCH_PREVIEW[0].image, "Our Atelier")
              }
              onClick={() => setOpenMenu(openMenu === "discover" ? null : "discover")}
              className={`inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                openMenu === "discover" ? "text-plum-noir" : "text-ink hover:text-plum-noir"
              }`}
            >
              Discover <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </nav>

          {/* Right: Currency + Actions */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <div className="hidden sm:flex items-center gap-1.5 border border-border-pearl px-2.5 py-1.5 text-[11px] font-medium text-ink">
              <Globe2 className="h-3.5 w-3.5 text-plum-noir" />
              <select
                aria-label="Select country and currency"
                value={country}
                onChange={(e) => setCountry(e.target.value as SupportedCountry)}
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
              className="relative inline-flex items-center p-2 text-ink hover:text-plum-noir transition-colors"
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

        {/* Desktop Mega-Menu Dropdown */}
        {openMenu ? (
          <div
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onMouseLeave={scheduleClose}
            className="hidden lg:block w-full border-t border-border-pearl bg-pure-white shadow-xl"
          >
            <div className="grid w-full grid-cols-[1fr_1fr_320px] gap-10 px-4 sm:px-6 lg:px-8 xl:px-10 py-10">
              {openMenu === "jewelry" ? (
                <>
                  <div>
                    <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
                      Shop by Category
                    </p>
                    <ul className="space-y-2.5">
                      {NAV_CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/shop?category=${cat.name}`}
                            onMouseEnter={() => setPreview({ image: cat.image, label: cat.name })}
                            onClick={() => setOpenMenu(null)}
                            className="text-sm text-ink hover:text-plum-noir transition-colors"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
                      Shop by Metal Purity
                    </p>
                    <ul className="space-y-2.5">
                      {METAL_SWATCH_PREVIEW.map((m) => (
                        <li key={m.label}>
                          <Link
                            href={`/shop?${m.query}`}
                            onMouseEnter={() => setPreview({ image: m.image, label: m.label })}
                            onClick={() => setOpenMenu(null)}
                            className="text-sm text-ink hover:text-plum-noir transition-colors"
                          >
                            {m.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}

              {openMenu === "engagement" ? (
                <>
                  <div>
                    <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
                      By Setting Style
                    </p>
                    <ul className="space-y-2.5">
                      {ENGAGEMENT_STYLES.map((st) => (
                        <li key={st.slug}>
                          <Link
                            href={`/shop?style=${st.slug}`}
                            onClick={() => setOpenMenu(null)}
                            className="text-sm text-ink hover:text-plum-noir transition-colors"
                          >
                            {st.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
                      By Diamond Shape
                    </p>
                    <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                      {DIAMOND_SHAPE_CATALOG.slice(0, 8).map((sh) => (
                        <li key={sh.slug}>
                          <Link
                            href={`/shop?shape=${sh.slug}`}
                            onMouseEnter={() => setPreview({ image: sh.image, label: sh.name })}
                            onClick={() => setOpenMenu(null)}
                            className="text-sm text-ink hover:text-plum-noir transition-colors"
                          >
                            {sh.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}

              {openMenu === "discover" ? (
                <>
                  {DISCOVER_GROUPS.map((grp) => (
                    <div key={grp.heading}>
                      <p className="mb-4 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-plum-noir">
                        {grp.heading}
                      </p>
                      <ul className="space-y-2.5">
                        {grp.links.map((lk) => (
                          <li key={lk.href}>
                            <Link
                              href={lk.href}
                              onClick={() => setOpenMenu(null)}
                              className="text-sm text-ink hover:text-plum-noir transition-colors"
                            >
                              {lk.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </>
              ) : null}

              {/* Live Editorial Preview Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-border-pearl bg-pearl">
                <MediaImage
                  src={preview.image}
                  alt={preview.label}
                  fill
                  sizes="320px"
                  transformWidth={640}
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-velvet-noir/80 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-pure-white">
                  {preview.label}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Mobile Menu Accordion */}
        {mobileOpen ? (
          <div className="max-h-[80svh] overflow-y-auto border-t border-border-pearl bg-pure-white px-4 sm:px-6 py-5 lg:hidden">
            <div className="space-y-3">
              {[
                {
                  key: "jewelry",
                  label: "Jewelry",
                  items: NAV_CATEGORIES.map((c) => ({
                    label: c.name,
                    href: `/shop?category=${c.name}`,
                  })),
                },
                {
                  key: "engagement",
                  label: "Engagement",
                  items: ENGAGEMENT_STYLES.map((s) => ({
                    label: s.name,
                    href: `/shop?style=${s.slug}`,
                  })),
                },
                {
                  key: "discover",
                  label: "Discover",
                  items: DISCOVER_GROUPS.flatMap((g) => g.links),
                },
              ].map((sec) => (
                <div key={sec.key} className="border-b border-border-pearl pb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection(mobileSection === sec.key ? null : sec.key)
                    }
                    className="flex w-full items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-ink"
                  >
                    <span>{sec.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSection === sec.key ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileSection === sec.key ? (
                    <ul className="mt-3 space-y-2.5 pl-2">
                      {sec.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-sm text-muted hover:text-plum-noir"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}

              <Link
                href="/custom-order"
                onClick={() => setMobileOpen(false)}
                className="block border-b border-border-pearl pb-3 text-xs font-medium uppercase tracking-[0.2em] text-ink"
              >
                Bespoke Custom Order
              </Link>
              <Link
                href="/offers"
                onClick={() => setMobileOpen(false)}
                className="block border-b border-border-pearl pb-3 text-xs font-medium uppercase tracking-[0.2em] text-ink"
              >
                Offers
              </Link>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  Currency ({currency})
                </span>
                <div className="inline-flex border border-border-pearl">
                  {(["US", "CA"] as SupportedCountry[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCountry(code)}
                      className={`px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] ${
                        country === code
                          ? "bg-plum-noir text-pure-white"
                          : "bg-pure-white text-ink"
                      }`}
                    >
                      {CURRENCIES[code].currency}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 pt-3">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink"
                >
                  <Heart className="h-4 w-4 text-plum-noir" /> Wishlist
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink"
                >
                  <User className="h-4 w-4 text-plum-noir" /> Account
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
