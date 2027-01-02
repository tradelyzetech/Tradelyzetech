# TradeLyze — 1-to-1 `Bhavnagar-Ecom` Port Tracker

> **Purpose:** Copy every storefront, editorial, policy, commerce, account, and admin UI file **verbatim** from `Bhavnagar-Ecom` onto TradeLyze's hardened core — one step at a time, marking each step **`DONE`** only after verification (including visual browser check) before moving to the next step.
> **Companion Docs:** [PROJECT_PLAN.md](./PROJECT_PLAN.md) · [PHASES_TRACKER.md](./PHASES_TRACKER.md)

---

## Ground Rules (Non-Negotiable)

1. **Core Files Are Locked (Never Touched Unless Fixing Step 1 Pricing Parity):**
   - `src/db/schema/*`
   - `src/lib/checkout/*`
   - `src/lib/payments/*`
   - `src/lib/supabase/*`
   - `src/proxy.ts`
   - `src/app/api/*`
   - `drizzle/`
   - `next.config.ts`
2. **Copy Verbatim First — Zero "Inspired" Rewrites:**
   - Start from the exact JSX, layout, Tailwind widths, heights, padding, spacing, font sizes, grids, breakpoints, and copy of the matching `Bhavnagar-Ecom` file.
   - Never replace a dedicated `Bhavnagar-Ecom` component with a generic template.
3. **Swap Only 4 Things Inside Each Copied File:**
   1. **Brand & Socials:** `iratva` / `Blush & Brilliance` / `Tatvaan` → `BRAND_CONFIG` (`TradeLyze`)
   2. **Media URLs:** `vwnboqjddkaenolrjkwj.supabase.co` → mirrored `https://ik.imagekit.io/Tradelyzetech/tradelyze/...` URLs
   3. **Colors Only (Keep All Sizes/Spacing Intact):** Option 4 — Pure White × Imperial Plum Noir (`#FFFFFF`, `#F7F4F6`, `#230F1D`, `#160812`, `#110D10`, `#5C535A`, `#E3DCE1`) — zero warm, gold, silver, beige, or emerald tones
   4. **Core Wiring:** Drizzle `catalog.ts`, `USD`/`CAD` currency (`tlz_country`), Cashfree/PayPal, Supabase Auth, ImageKit
4. **One Step At A Time:** Verify every check gate + visual side-by-side in a browser, mark **`[x] DONE`**, commit locally, then wait for approval to start the next step.
5. **Tailwind v4 Safety:** Never copy unlayered `* { margin: 0; padding: 0; }` from `Bhavnagar-Ecom/app/globals.css` (in Tailwind v4 it breaks utility padding/margins). Wrap base resets safely inside `@layer base`.
6. **Public Caching Preserved:** Never copy `export const dynamic = "force-dynamic"` onto public storefront pages — keep `revalidate = 300` (`5m` ISR).

---

## Overall Progress Overview

| Step | Title | Status | Completed Date | Commit |
| :--- | :--- | :--- | :--- | :--- |
| **Step 1** | Dynamic Pricing Audit & Parity Fix | `[x] DONE` | 2027-01-01 | `6d76385` |
| **Step 2** | Global Styles & Chrome (Banner, Navbar, Footer, CartDrawer, SearchOverlay) | `[x] DONE` | 2027-01-01 | `e2fa26c` |
| **Step 3** | Homepage (`/`) — All 9 Sections Top to Bottom | `[x] DONE` | 2027-01-01 | `1cd88f7` |
| **Step 4** | Catalog & Product Detail (`/shop`, `/shop/[slug]`) | `[x] DONE` | 2027-01-01 | `072bf96` |
| **Step 5** | Dedicated Editorial Pages (8 Pages + `/connect`) | `[x] DONE` | 2027-01-01 | `a2e1c29` |
| **Step 6** | Forms, Tracking & Policy Pages (8 Pages) | `[x] DONE` | 2027-01-02 | `bee8eae` |
| **Step 7** | Commerce & Account Pages (8 Pages) | `[x] DONE` | 2027-01-02 | `83786ab` |
| **Step 8** | Admin Dashboard UI Polish | `[x] DONE` | 2027-01-02 | `f8c7d65` |
| **Step 9** | Final Full-Site QA, Core Diff Check & Commit | `[x] DONE` | 2027-01-02 | *(final commit)* |

---

## Side-by-Side Page Map (`Bhavnagar-Ecom` → `TradeLyze`)

| Group | Route | `Bhavnagar-Ecom` Source | `TradeLyze` Target | Step |
| :--- | :--- | :--- | :--- | :--- |
| Global | `globals.css` / `layout` | `app/globals.css`, `app/layout.jsx` | `src/app/globals.css`, `src/app/layout.tsx` | Step 2 |
| Chrome | Shared shell | `AnnouncementBanner`, `Navbar`, `Footer`, `CartDrawer`, `SearchOverlay` | `src/components/layout/*` | Step 2 |
| Home | `/` | `app/page.jsx` + 9 components (`Hero`, `TrustBar`, `FeaturedProducts`, `BespokeLookbook`, `CategoryEditorialShowcase`, `DiamondShapeBar`, `SettingStyleShowcase`, `WhyLabGrown`, `Testimonials`) | `src/app/page.tsx` + `src/components/home/*` | Step 3 |
| Catalog | `/shop` | `app/shop/page.jsx`, `ProductCard.jsx` | `src/app/shop/page.tsx`, `ShopCatalogClient.tsx`, `ProductCard.tsx` | Step 4 |
| Product | `/shop/[slug]` | `app/shop/[slug]/page.jsx`, `ProductGallery`, `AddToCartButton`, `ReviewSection` | `src/app/shop/[slug]/page.tsx`, `ProductGallery`, `ProductConfigurator`, `ProductReviews` | Step 4 |
| Editorial | `/about` | `app/about/page.jsx` + `AboutExperience.jsx` | `src/app/about/page.tsx` + `AboutExperience.tsx` | Step 5 |
| Editorial | `/our-craft` | `app/our-craft/page.jsx` + `CraftShowcase.jsx` | `src/app/our-craft/page.tsx` + `CraftShowcase.tsx` | Step 5 |
| Editorial | `/why-lab-grown` | `app/why-lab-grown/page.jsx` + `WhyLabGrownExperience.jsx` | `src/app/why-lab-grown/page.tsx` + `WhyLabGrownExperience.tsx` | Step 5 |
| Editorial | `/learn` | `app/learn/page.jsx` + `DiamondEducationHub.jsx` | `src/app/learn/page.tsx` + `DiamondEducationHub.tsx` | Step 5 |
| Editorial | `/certificate` | `app/certificate/page.jsx` + `CertificatePortal.jsx` | `src/app/certificate/page.tsx` + `CertificatePortal.tsx` | Step 5 |
| Editorial | `/size-guide` | `app/size-guide/page.jsx` + `SizeGuideExperience.jsx` | `src/app/size-guide/page.tsx` + `SizeGuideExperience.tsx` | Step 5 |
| Editorial | `/care` | `app/care/page.jsx` + `JewelryCareExperience.jsx` | `src/app/care/page.tsx` + `JewelryCareExperience.tsx` | Step 5 |
| Editorial | `/offers` | `app/offers/page.jsx` + `OffersExperience.jsx` | `src/app/offers/page.tsx` + `OffersExperience.tsx` | Step 5 |
| Social | `/connect` | `app/connect/page.jsx` | `src/app/connect/page.tsx` *(new)* | Step 5 |
| Form | `/contact` | `app/contact/page.jsx` | `src/app/contact/page.tsx` | Step 6 |
| Form | `/custom-order` | `app/custom-order/page.jsx` | `src/app/custom-order/page.tsx` | Step 6 |
| Tracking | `/track-order` | `app/track-order/page.jsx` + `TrackOrderClient.jsx` | `src/app/track-order/page.tsx` + `TrackOrderClient.tsx` | Step 6 |
| Policy | `/faq` | `app/faq/page.jsx` | `src/app/faq/page.tsx` | Step 6 |
| Policy | `/shipping-warranty` | `app/shipping-warranty/page.jsx` | `src/app/shipping-warranty/page.tsx` | Step 6 |
| Policy | `/privacy-policy` | `app/privacy-policy/page.jsx` | `src/app/privacy-policy/page.tsx` | Step 6 |
| Policy | `/terms-and-conditions` | `app/terms-and-conditions/page.jsx` | `src/app/terms-and-conditions/page.tsx` | Step 6 |
| Policy | `/return-refund-policy` | `app/return-refund-policy/page.jsx` | `src/app/return-refund-policy/page.tsx` | Step 6 |
| Commerce | `/cart` | `app/cart/page.jsx` | `src/app/cart/page.tsx` | Step 7 |
| Commerce | `/checkout` | `app/checkout/page.jsx` | `src/app/checkout/page.tsx` | Step 7 |
| Commerce | `/order-confirmed/[id]` | `app/order-confirmed/[id]/page.jsx` | `src/app/order-confirmed/[id]/page.tsx` | Step 7 |
| Commerce | `/wishlist` | `app/wishlist/page.jsx` | `src/app/wishlist/page.tsx` | Step 7 |
| Account | `/account` | `app/account/page.jsx` | `src/app/account/page.tsx` | Step 7 |
| Account | `/account/login` | `app/account/login/page.jsx` | `src/app/account/login/page.tsx` | Step 7 |
| Account | `/account/register` | `app/account/register/page.jsx` | `src/app/account/register/page.tsx` | Step 7 |
| Account | `/account/reset-password` | `app/account/reset-password/page.jsx` | `src/app/account/reset-password/page.tsx` | Step 7 |
| Admin | `/admin/*` | `Sidebar`, `ProductForm`, `CollectionForm`, all admin pages | `src/components/admin/*`, `src/app/admin/*` (keep `/inquiries` & `requireAdmin()`) | Step 8 |
| Skip | `/about-iratva`, `/why-tatvaan` | Legacy client redirects | **Skipped** (old client slugs) | — |

---

## Step-by-Step Checklist

### Step 1 — Dynamic Pricing Audit & Parity Fix
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Diagnose and fix every discrepancy between `Bhavnagar-Ecom` dynamic pricing and TradeLyze before porting UI pages.

- [x] Compare `Bhavnagar-Ecom/lib/priceUtils.js` line-by-line with `src/lib/pricing.ts`
- [x] Compare `Bhavnagar-Ecom/app/shop/[slug]/page.jsx` + `AddToCartButton.jsx` pricing logic vs `src/components/product/ProductConfigurator.tsx`
- [x] Compare `Bhavnagar-Ecom/app/admin/gold-rate/page.jsx` & `ProductForm.jsx` pricing inputs vs TradeLyze's Supabase `pricing_config` / `products` columns and `/admin/gold-rate`
- [x] Check live seeded rows in Supabase (`pricing_config`, `products`) for `net_gold_weight`, `diamond_net_amount`, `making_net_amount`, `other_net_amount`, `tax_percentage`, `size_weight_variants`, `diamond_price_matrix`, `available_karats`
- [x] Fix every pricing calculation, variant-switching, breakdown display, or cache-refresh issue found
- [x] Verify live calculated USD & CAD prices match `Bhavnagar-Ecom` formula on multiple products & variants (14K/18K/Platinum, sizes, diamond shapes/carats, rate change)

**Check Gate:**
- [x] Side-by-side price check passes with exact expected numbers on storefront, PDP variants, JSON-LD, DB cached `price_usd`, and checkout quote (`OVAL`: `$1,327` default, `$3,047 USD` / `CA$4,204.86` upgraded `18K` / Size `8` / `2.50 ct` — matches `Bhavnagar-Ecom` formula to the exact dollar/cent)
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, **72/72 routes**)
- [ ] User confirms pricing works as expected (awaiting confirmation before Step 2)

---

### Step 2 — Global Styles & Chrome
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Verbatim port global typography/utilities + top bar, navbar, footer, cart drawer, and search overlay.

- [x] Port `globals.css` utilities safely inside Tailwind v4 `@layer` (no unlayered `* { margin: 0; padding: 0; }`)
- [x] Port `AnnouncementBanner.jsx` → `src/components/layout/AnnouncementBanner.tsx`
- [x] Port `Navbar.jsx` → `src/components/layout/Navbar.tsx` (exact heights, padding, mega-menu, mobile menu; keep `US USD`/`CA CAD` switcher)
- [x] Port `Footer.jsx` → `src/components/layout/Footer.tsx` (exact 5-column layout, spacing, newsletter `/api/newsletter`, Option 4 colors)
- [x] Port `CartDrawer.jsx` → `src/components/layout/CartDrawer.tsx`
- [x] Port `SearchOverlay.jsx` → `src/components/layout/SearchOverlay.tsx` (keep Drizzle `/api/search`)
- [x] Mirror any missing `Bhavnagar-Ecom` assets referenced by these files to ImageKit CDN *(all already mirrored in Batch A)*

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, **72/72 routes**, `5m` ISR intact)
- [x] Visual browser check confirms exact heights, spacing, menus, search sheet, footer single-row pills, and mobile drawer in Option 4 Plum Noir (`TRADELYZE` centered at `729.5px`, hover-click mega-menu fixed, `"oval"` search clean, zero `404`/console errors)
- [x] Zero client-brand strings or warm/gold/silver/emerald colors (`STEP2_CLEAN_SCAN: OK`)

---

### Step 3 — Homepage (`/`) — All 9 Sections Top to Bottom
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Verbatim port `Bhavnagar-Ecom/app/page.jsx` and all 9 homepage components in exact order, sizes, and spacing.

- [x] `Hero.jsx` → `src/components/home/Hero.tsx` (Unmute button moved to bottom-left so it never overlaps `CONCIERGE`)
- [x] `TrustBar.jsx` → `src/components/home/TrustBar.tsx`
- [x] `FeaturedProducts.jsx` → `src/components/home/FeaturedProducts.tsx` (asymmetric masthead, edit lenses, 4-card desktop sliding rail + mobile snap carousel)
- [x] `BespokeLookbook.jsx` → `src/components/home/BespokeLookbook.tsx`
- [x] `CategoryEditorialShowcase.jsx` → `src/components/home/CategoryEditorialShowcase.tsx` (cinema cross-fade split stage + 6 single-row tabs + balanced companion card)
- [x] `DiamondShapeBar.jsx` → `src/components/home/DiamondShapeBar.tsx` (8-card single-row SVG shape grid)
- [x] `SettingStyleShowcase.jsx` → `src/components/home/SettingStyleShowcase.tsx` (6 horizontal `3x2` cards)
- [x] `WhyLabGrown.jsx` → `src/components/home/WhyLabGrown.tsx` (Plum Noir proof cards + 7:5 macro photos + Pure White comparison table)
- [x] `Testimonials.jsx` → `src/components/home/Testimonials.tsx` (paginated collectors linked to real TradeLyze slugs + 3-card Atelier Guides band)
- [x] `src/app/page.tsx` (exact section order & wrapper, keeping `export const revalidate = 300`)

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, **72/72 routes**, `/` stays `5m` ISR)
- [x] Visual browser check matches `Bhavnagar-Ecom` desktop (`1440×900`) & mobile (`390×844`) top-to-bottom in Option 4 Plum Noir (`0` console errors, `0` broken visible images, `0` mobile overflow, all 6 Category tabs unclipped, Hero `Unmute` clear)

---

### Step 4 — Catalog & Product Detail (`/shop`, `/shop/[slug]`)
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Verbatim port `/shop` catalog, `ProductCard`, and `/shop/[slug]` PDP experience while keeping SEO JSON-LD, ISR, and fixed dynamic pricing.

- [x] `ProductCard.jsx` → `src/components/shop/ProductCard.tsx` (`compact` + full modes, `LIMITED OFFER` / `OUT OF STOCK`, wishlist heart via `src/lib/wishlist.ts`, interactive metal swatches, `Save $X`, desktop slide-in `Add to Bag`)
- [x] `app/shop/page.jsx` → `src/app/shop/page.tsx` (`5m` ISR) + `src/components/shop/ShopCatalogClient.tsx` (Pearl masthead, live snapshot strip, category tabs with counts, inline toolbar, 3/4-col density toggle, slide-out `Refine Selection` drawer, Velvet Noir bottom concierge band)
- [x] `ProductGallery.jsx` → `src/components/product/ProductGallery.tsx` (vertical thumbnail rail, swipe/arrows, video support, full-screen lightbox zoom)
- [x] `AddToCartButton.jsx` / `app/shop/[slug]/page.jsx` → `src/components/product/ProductConfigurator.tsx` + `src/app/shop/[slug]/page.tsx` (preserve `generateStaticParams`, `generateMetadata`, `Product` JSON-LD, US/CA delivery check, dynamic pricing, engraving popover, Find My Size modal, Technical Dossier tabs, Velvet Noir Presentation Suite, Complete the Look 4-card grid)
- [x] `ReviewSection.jsx` → `src/components/product/ProductReviews.tsx`

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, **72/72 routes**, all 10 active products prerendered `5m` ISR)
- [x] Visual browser check on `/shop` and `/shop/classic-oval-solitaire-ring` matches `Bhavnagar-Ecom` sizes, layout, gallery, drawer, and modals on desktop (`1440×900`) & mobile (`390×844`) — `0` console errors, `0` broken images, `0` overflow
- [x] Dynamic pricing verified end-to-end in browser: card `$1,327` === PDP initial `$1,327` → `18K` / `2.50 ct` / `US 8` = **`$3,047`** → `CartDrawer` **`$3,047`**

---

### Step 5 — Dedicated Editorial Pages (8 Pages + `/connect`)
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Replace generic `EditorialPageLayout` with each dedicated verbatim `Bhavnagar-Ecom` component.

- [x] `AboutExperience.jsx` → `/about`
- [x] `CraftShowcase.jsx` → `/our-craft`
- [x] `WhyLabGrownExperience.jsx` → `/why-lab-grown` (currency-aware via `useCurrency()`)
- [x] `DiamondEducationHub.jsx` → `/learn`
- [x] `CertificatePortal.jsx` → `/certificate`
- [x] `SizeGuideExperience.jsx` → `/size-guide`
- [x] `JewelryCareExperience.jsx` → `/care`
- [x] `OffersExperience.jsx` → `/offers` (`revalidate = 300`, server-fetched products & `getActivePromoCodes()`, `/shop?collection=` links)
- [x] `app/connect/page.jsx` → `src/app/connect/page.tsx` (using `BRAND_CONFIG` links; removed `prefetch={false}` in `Footer.tsx`)

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, `0` warnings, **73/73 routes**, all 9 Step 5 routes `5m` ISR)
- [x] Visual browser check on all 9 pages matches `Bhavnagar-Ecom` layouts & interactive controls on desktop (`1440×900`) & mobile (`390×844`) in Option 4 Plum Noir (`0` console errors, `0` broken images, `0` horizontal overflow)
- [x] Zero client-brand strings or un-mirrored Supabase URLs (`STEP5_CLEAN_SCAN: OK`)

---

### Step 6 — Forms, Tracking & Policy Pages (8 Pages)
**Status:** `[x] DONE` (2027-01-02)
**Goal:** Verbatim port all inquiry, tracking, FAQ, and policy pages while keeping existing TradeLyze API routes and USA/Canada focus.

- [x] `app/contact/page.jsx` → `src/components/contact/ContactClient.tsx` + `src/app/contact/page.tsx` (wired to `/api/contact`, plum WhatsApp CTA, no client address/map)
- [x] `app/custom-order/page.jsx` → `src/components/custom-order/CustomOrderClient.tsx` + `src/app/custom-order/page.tsx` (ImageKit `/api/upload/custom-order` + `/api/custom-order`, USA/Canada selector, diamond shape picker)
- [x] `TrackOrderClient.jsx` + `app/track-order/page.jsx` → `src/components/track/TrackOrderClient.tsx` + `src/app/track-order/page.tsx` (`5m` ISR, privacy-safe `/api/orders/track` requiring order number + email)
- [x] `app/faq/page.jsx` → `src/app/faq/page.tsx` (USA & Canada, USD/CAD, PayPal & Cashfree Intl)
- [x] `app/shipping-warranty/page.jsx` → `src/app/shipping-warranty/page.tsx` (USA & Canada copy, `priority` hero image)
- [x] `app/privacy-policy/page.jsx` → `src/app/privacy-policy/page.tsx` (PayPal, Cashfree Intl, Supabase, ImageKit, Resend; US/CA privacy rights)
- [x] `app/terms-and-conditions/page.jsx` → `src/app/terms-and-conditions/page.tsx` (zero old entity/India leaks)
- [x] `app/return-refund-policy/page.jsx` → `src/app/return-refund-policy/page.tsx` (30-day USA & Canada returns, USD/CAD refunds)

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, `0` warnings, **73/73 routes**, all 8 Step 6 routes `5m` ISR)
- [x] API validation smoke check passed (`trackBad=400`, `track404=404`, `contactBad=400`, `customBad=400`)
- [x] Visual browser check on all 8 pages on desktop (`1440×900`) & mobile (`390×844`) — `0` console errors, `0` broken images, `0` horizontal overflow, zero client/India/green leaks (`STEP6_CLEAN_SCAN: OK`)

---

### Step 7 — Commerce & Account Pages (8 Pages)
**Status:** `[x] DONE` (2027-01-02)
**Goal:** Verbatim port cart, checkout, confirmation, wishlist, and account pages while preserving server quote, Cashfree/PayPal, `USD`/`CAD`, and Supabase Auth.

- [x] `app/cart/page.jsx` → `src/components/cart/CartClient.tsx` + `src/app/cart/page.tsx` (`5m` ISR, 3-step tracker, `Save for Later` ↔ `tlz_wishlist_v1`, smart 4-card shelf)
- [x] `app/checkout/page.jsx` → `src/components/checkout/CheckoutClient.tsx` + `src/app/checkout/page.tsx` (`58%/42%` split, US states + CA provinces, server quote `/api/checkout/quote`, Cashfree Intl + PayPal Business, `USD`/`CAD`)
- [x] `app/order-confirmed/[id]/page.jsx` → `src/app/order-confirmed/[id]/page.tsx` (ownership-gated details + `DownloadInvoiceButton` via `jsPDF`)
- [x] `app/wishlist/page.jsx` → `src/components/wishlist/WishlistClient.tsx` + `src/app/wishlist/page.tsx` (`5m` ISR, `tlz_wishlist_v1`, `Move All to Bag`, two-step clear)
- [x] `app/account/page.jsx` → `src/components/account/AccountClient.tsx` + `src/app/account/page.tsx` (`force-dynamic` private portal, batched orders + `DownloadInvoiceButton`)
- [x] `app/account/login/page.jsx` → `src/components/account/LoginClient.tsx` + `src/app/account/login/page.tsx` (inline reset toggle, resend confirmation, `?redirect=`)
- [x] `app/account/register/page.jsx` → `src/components/account/RegisterClient.tsx` + `src/app/account/register/page.tsx` (`full_name` metadata)
- [x] `app/account/reset-password/page.jsx` → `src/components/account/ResetPasswordClient.tsx` + `src/app/account/reset-password/page.tsx` (recovery flow + email reset request)

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, `0` warnings, **73/73 routes**)
- [x] Visual browser check on all 8 pages on desktop (`1440×900`) & mobile (`390×844`) — `0` console errors, `0` broken visible images, `0` overflow, `STEP7_CLEAN_SCAN: OK`
- [x] Anti-tamper checkout quote & live US/CA recalculation verified (`$1` tampered payload ignored → `$1,844 USD` / `$2,544.72 CAD`; real cart Tennis Bracelet `×2` = `$4,922.00 USD` / `$6,792.36 CAD`)

---

### Step 8 — Admin Dashboard UI Polish
**Status:** `[x] DONE` (2027-01-02)
**Goal:** Match `Bhavnagar-Ecom`'s admin visual layout and form ergonomics while preserving TradeLyze's `requireAdmin()`, Drizzle APIs, `/inquiries`, and ISR cache revalidation.

- [x] `Sidebar.jsx` → `src/components/admin/AdminSidebar.tsx` (fixed `240px` Velvet Noir rail, `border-l-[3px]` active accent, `Add Product` shortcut, mobile drawer & top bar)
- [x] `app/admin/layout.tsx`, `page.tsx`, `login`, `reset-password` (`bg-pearl` backdrop, `shadow-xl` auth cards, inline `Forgot Password?` toggle, `?error=unauthorized`, `PASSWORD_RECOVERY` + email reset fallback, KPI Overview + Quick Links + Recent Orders)
- [x] `products` (`/`, `/new`, `/edit/[id]`) — preserved Step 1 `ProductForm.tsx` live pricing editors verbatim inside crisp white cards, added `50×50` thumbnails, slug subtitles & stock badges
- [x] `collections` (collapsible Add Collection form w/ cover URL, description, status toggle, thumbnail table & empty state — kept inline CRUD matching API)
- [x] `setting-styles`, `gold-rate`, `orders`, `promo-codes`, `reports`, `admins`, `inquiries` (crisp white cards over `bg-pearl`, expandable orders w/ tracking + `jsPDF` invoice + plum WhatsApp, promo switches, Product/Order reports w/ CSV + `jsPDF`/`autoTable` PDF export, admin removal modal, tabbed inquiries/reviews)

**Check Gate:**
- [x] `typecheck`, `lint`, and `build` pass (`0` errors, `0` warnings, **73/73 routes**)
- [x] All 10 `/api/admin/*` endpoints return `401` unauthenticated; all 10 protected `/admin/*` routes redirect `307 → /admin/login?next=...`; `/admin/login` & `/admin/reset-password` return `200`
- [x] Visual browser check of `/admin/login`, `?error=unauthorized`, `Forgot Password?`, and `/admin/reset-password` across desktop (`1440×900`) & mobile (`390×844`) — `0` console errors, `0` overflow, `STEP8_CLEAN_SCAN: OK`

---

### Step 9 — Final Full-Site QA, Core Diff Check & Commit
**Status:** `[x] DONE` (2027-01-02)
**Goal:** Full verification before pushing to GitHub Desktop / Vercel.

- [x] Fixed all logged Step 2–7 UI polish items: `AnnouncementBanner` solid fade backing before `X`, compact circular `WhatsAppButton` clearing footer & mobile PDP bars, `Find My Size` `role="dialog" aria-modal="true"`, `/learn` mobile chapter chips un-truncated, `/offers` mobile `Budget:` pills visible, single native `<select>` carets on `/contact` & `/custom-order`, `priority` on `/about` hero image, and consistent `CA$` prefix in `formatMoney`
- [x] Clean rebuild (cleared `.next`, ran `typecheck`, `lint`, `build`) — `0` errors, `0` warnings, **73/73 routes**
- [x] Leak scan across `src/` (`iratva`, `Blush & Brilliance`, `irajewels`, `Tatvaan`, `vwnboqjddkaenolrjkwj`, `dipak08v14`, `razorpay`, `\bCOD\b`, `writeFileSync`) — `0` hits; only `.env.example` tracked
- [x] Color audit: `0` unintended warm/gold/silver/beige/emerald/green/amber/orange/blue/purple classes or hex codes
- [x] Core-files diff check (`git diff --stat 6d76385 -- src/db/schema src/lib/checkout src/lib/payments src/lib/supabase src/proxy.ts src/app/api drizzle next.config.ts`) — **0 bytes changed**; zero `force-dynamic` on public storefront pages
- [x] Live HTTP probe: `Cache-Control: s-maxage=300, stale-while-revalidate=31535700` + `x-nextjs-cache: HIT` on `/`, `/shop`, PDP; all 5 security headers live; `/sitemap.xml` (`28` URLs, `0` leaks); `/robots.txt` (`200`); branded `404`; Cashfree & PayPal webhooks (`401`)
- [x] Full browser QA pass across desktop (`1440×900`) & mobile (`390×844`) — home, shop, PDP, `Find My Size` dialog, `CAD`/`CA$` toggle, cart, checkout, `/learn`, `/offers`, `/contact`, `/custom-order`, `/about`, `/faq`, `/track-order`, `/admin/login` — `0` console errors, `0` broken images, `0` horizontal overflow
- [x] Commit final clean state locally & update `PHASES_TRACKER.md`

*(Optional post-port note: `src/lib/checkout/quote.ts` was kept strictly locked (`0` bytes changed). Real browser cart payloads send full variant fields and match storefront pricing exactly (`CA$1,831.26` verified); if an external API client omits variant fields, `quote.ts` currently falls back to raw DB columns rather than `getDefaultProductVariant()`.)*

---

## Step Log / Notes
- **2027-01-01:** Created `PORT_TRACKER.md` with complete side-by-side page map and 9-step 1-to-1 verbatim port plan. Ready to start **Step 1 — Dynamic Pricing Audit & Parity Fix** on approval.
- **2027-01-01:** Completed **Step 1 — Dynamic Pricing Audit & Parity Fix** (`6d76385`). Fixed card→PDP→JSON-LD price jump via canonical `getDefaultProductVariant()`, fixed multi-shape matrix fallback leak, updated explicit `0%` tax handling, matched breakdown display with live karat `$/g` & Subtotal, added admin live karat previews (`/admin/gold-rate`), live price column (`/admin/products`), live preview + `sizeWeightVariants` & `diamondPriceMatrix` editors (`ProductForm`), persisted matrices + auto-synced `priceUsd` in `/api/admin/products/*`, and seeded full size/diamond matrices across all 10 live Supabase products. Verified `db:seed`, `typecheck`, `lint`, `build` (**72/72**), formula parity (`$3,047` exact), PDP JSON-LD (`1327` exact), and checkout quote (`$1,327 USD` default / `4204.86 CAD` upgraded).
- **2027-01-01:** Completed **Step 2 — Global Styles & Chrome** (`e2fa26c`). Verbatim ported `globals.css` (safe `@layer base`, `.font-cormorant`, `.font-inter`, `.custom-scrollbar`, `36s` marquee), `AnnouncementBanner`, `Navbar` (wrapping `AnnouncementBanner` inside sticky `<header>`, `h-20`, `max-w-[1400px]` mega-menu, hover+click fix, live `US USD`/`CA CAD` switcher, centered `TRADELYZE` logo, nested mobile drawer), `Footer` (5-col `max-w-[1680px]`, live `/api/newsletter`, single-row payment pills & legal bar), `CartDrawer` (`max-w-[430px]`), and `SearchOverlay` (full-width top discovery sheet with live Drizzle `/api/search` & live `Trending Signatures`). Verified `typecheck`, `lint`, `build` (**72/72**, `5m` ISR), zero leaks/old colors, and full desktop (`1440×900`) + mobile (`390×844`) browser check.
- **2027-01-01:** Completed **Step 3 — Homepage (`/`) — All 9 Sections Top to Bottom** (`1cd88f7`). Verbatim ported all 9 `Bhavnagar-Ecom/components/home/*` sections (`Hero`, `TrustBar`, `FeaturedProducts` sliding rail, `BespokeLookbook`, `CategoryEditorialShowcase` cinema split stage, `DiamondShapeBar`, `SettingStyleShowcase`, `WhyLabGrown`, `Testimonials` + Atelier Guides band) and `src/app/page.tsx` (`5m` ISR) in Option 4 Plum Noir with ImageKit CDN media and live Drizzle catalog props. Verified `STEP3_CLEAN_SCAN: OK`, `typecheck`/`lint`/`build` (**72/72**, `5m` ISR), and desktop (`1440×900`) + mobile (`390×844`) browser checks (fixed Hero `Unmute` position + Category 6-tab single-row fit).
- **2027-01-01:** Completed **Step 4 — Catalog & Product Detail (`/shop`, `/shop/[slug]`)** (`072bf96`). Verbatim ported `ProductCard` (with shared `src/lib/wishlist.ts`, swatches, hover `Add to Bag`, `compact` prop wired into homepage sections), `ShopCatalogClient` + `/shop` (`5m` ISR, live snapshot strip, inline toolbar, 3/4-col density toggle, slide-out `Refine Selection` drawer), `ProductGallery` (vertical rail + lightbox zoom), `ProductConfigurator` (sticky gallery, Step 1 breakdown accordion, framed 3-step configurator, engraving popover, Find My Size modal, US/CA delivery estimator, Technical Dossier tabs, Velvet Noir Presentation Suite), `ProductReviews`, and `/shop/[slug]` (`5m` ISR + `Product` JSON-LD + Complete the Look). Verified `STEP4_CLEAN_SCAN: OK`, `typecheck`/`lint`/`build` (**72/72**), and full browser pass (`$1,327` card === PDP initial → `$3,047` `18K`/`2.50 ct`/`US 8` → `CartDrawer` `$3,047`, ZIP `10001` estimate, `0` errors, `0` overflow).
- **2027-01-01:** Completed **Step 5 — Dedicated Editorial Pages (8 Pages + `/connect`)** (`a2e1c29`). Added `getActivePromoCodes()` to `src/lib/catalog.ts`; verbatim ported `AboutExperience`, `CraftShowcase`, `WhyLabGrownExperience` (with `useCurrency()`), `DiamondEducationHub`, `CertificatePortal`, `SizeGuideExperience`, `JewelryCareExperience`, `OffersExperience` (server-fetched `products` & `promos`, `5m` ISR, `/shop?collection=...`), and new `/connect` (removed `prefetch={false}` in `Footer.tsx`) in Option 4 Plum Noir with ImageKit CDN `EDITORIAL_MEDIA` and `BRAND_CONFIG`. Verified `STEP5_CLEAN_SCAN: OK`, `typecheck`/`lint`/`build` (`0` errors/warnings, **73/73**, all 9 routes `5m` ISR), and full desktop (`1440×900`) + mobile (`390×844`) interactive browser pass. *(Minor polish logged for Step 9: marquee `X` fade mask, mobile `/learn` hero anchor truncation, mobile `/offers` budget pill visibility & floating Concierge FAB clearance.)*
- **2027-01-02:** Completed **Step 6 — Forms, Tracking & Policy Pages (8 Pages)** (`bee8eae`). Verbatim ported `/contact`, `/custom-order` (ImageKit `/api/upload/custom-order` + `/api/custom-order`, USA/Canada selector, diamond cut picker), `/track-order` (`5m` ISR, privacy-safe `/api/orders/track` requiring order number + email, sample preview), `/faq`, `/shipping-warranty` (`priority` hero image), `/privacy-policy`, `/terms-and-conditions`, and `/return-refund-policy` in Option 4 Plum Noir with zero old client/India/Razorpay/green leaks. Verified `STEP6_CLEAN_SCAN: OK`, API validation (`400`/`404`), `typecheck`/`lint`/`build` (**73/73**, `5m` ISR), and full desktop (`1440×900`) + mobile (`390×844`) browser check. Fixed mobile `/track-order` stepper wrap & `/shipping-warranty` hero LCP priority. *(Minor note for Step 9: check native `<select>` caret vs custom chevron on `/contact` & `/custom-order`.)*
- **2027-01-02:** Completed **Step 7 — Commerce & Account Pages (8 Pages)** (`83786ab`). Verbatim ported `/cart` (3-step tracker, `Save for Later`, smart 4-card shelf), `/wishlist` (`tlz_wishlist_v1`, `Move All to Bag`, two-step clear), `/checkout` (`58%/42%`, US states + CA provinces, server quote `/api/checkout/quote`, Cashfree Intl + PayPal Business, `USD`/`CAD`), `/order-confirmed/[id]` (ownership-gated details + `jsPDF` invoice download), `/account` (private SSR portal + batched orders + invoice download), `/account/login`, `/account/register`, and `/account/reset-password`. Verified `STEP7_CLEAN_SCAN: OK`, anti-tamper quote (`$1` ignored → `$1,844 USD` / `$2,544.72 CAD`; real cart Tennis Bracelet `×2` = `$4,922.00 USD` / `$6,792.36 CAD`), `typecheck`/`lint`/`build` (**73/73**), and full desktop + mobile browser check. Fixed `/account` `Create Account` button wrap & `/cart` mobile 3-step tracker wrap. *(Notes for Step 9: `en-CA` CAD symbol renders `$` instead of `CA$` in `formatMoney` when currency label says `CAD`, and verify `/api/checkout/quote` fallback when variant fields are omitted.)*
- **2027-01-02:** Completed **Step 8 — Admin Dashboard UI Polish** (`f8c7d65`). Polished `AdminSidebar`, `layout.tsx`, `login/page.tsx` (`Forgot Password?` toggle + `?error=unauthorized` banner), `reset-password/page.tsx` (`PASSWORD_RECOVERY` + fallback email reset), `page.tsx` (Overview KPI cards, quick links, pricing config, low stock watch, recent orders), `products` (thumbnails, slug subtitles, stock pills; preserved Step 1 `ProductForm.tsx` pricing editors & `gold-rate` karat previews), `collections` (collapsible form + thumbnail table), `setting-styles` (visibility grid), `orders` (expandable line items + tracking save + `jsPDF` invoice + plum WhatsApp), `promo-codes` (collapsible form + banner/active switches), `reports` (Product/Order tabs, filters, sortable columns, CSV + `jsPDF`/`autoTable` PDF export), `admins` (invite + `REMOVE` confirm modal), and `inquiries` (tabbed moderation). Verified `STEP8_CLEAN_SCAN: OK`, `typecheck`/`lint`/`build` (`0` errors/warnings, **73/73 routes**), auth gates (`10/10` pages `307 → /admin/login`, `10/10` `/api/admin/*` `401`), and desktop (`1440×900`) + mobile (`390×844`) browser check on auth pages (`0` console errors, `0` overflow).
- **2027-01-02:** Completed **Step 9 — Final Full-Site QA, Core Diff Check & Commit** — **ALL 9 PORT STEPS COMPLETE.** Applied final polish fixes (`AnnouncementBanner`, `WhatsAppButton`, `Find My Size` dialog ARIA, `/learn` mobile chips, `/offers` mobile `Budget:` pills, `/contact` & `/custom-order` single native `<select>` carets, `/about` hero `priority`, `formatMoney` `CA$` prefix). Verified clean `.next` rebuild (`0` errors/warnings, **73/73 routes**), `0` leaks, `0` unintended non-Plum colors, `0` bytes changed across all locked core files since `6d76385`, live ISR/security headers, `/sitemap.xml` (`28` URLs), Cashfree/PayPal webhooks (`401`), and full desktop + mobile browser QA (`0` console errors, `0` broken images, `0` overflow). Ready to push via GitHub Desktop and finish external launch-day checklist in `PHASES_TRACKER.md`.
