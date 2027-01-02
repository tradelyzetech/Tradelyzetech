# TradeLyze — Phases Execution Tracker

> **Companion Doc:** See [PROJECT_PLAN.md](./PROJECT_PLAN.md) for locked Phase 0 decisions and the `Bhavnagar-Ecom` audit notes.
> **How we use this file:** Work **one phase at a time**. Tick every task inside the phase, verify the **Check Gate**, mark the phase **DONE**, and only then move to the next phase.

---

## Overall Progress Overview

| Phase | Name | Status | Completed Date |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Brand, Business & Stack Lock | `[x] DONE` | 2027-01-01 |
| **Phase 1** | Accounts & Clean Foundation Setup | `[x] DONE` | 2027-01-01 |
| **Phase 2** | Database Schema & Drizzle ORM | `[x] DONE` | 2027-01-01 |
| **Phase 3** | ImageKit CDN, Auth & Security Baseline | `[x] DONE` | 2027-01-01 |
| **Phase 4** | Core Layout, Design System & Currency/WhatsApp | `[x] DONE` | 2027-01-01 |
| **Phase 5** | SEO-First Storefront Pages (SSR + ISR) | `[x] DONE` | 2027-01-01 |
| **Phase 6** | Cart, Account, Checkout, Payments & Emails | `[~] IN PROGRESS` | — |
| **Phase 7** | Admin Dashboard (`/admin`) | `[x] DONE` | 2027-01-01 |
| **Phase 8** | Performance, Load Readiness & Launch QA | `[~] QA READY` | 2027-01-01 |

---

## Phase 0 — Brand, Business & Stack Lock
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Lock every major business, market, payment, and technology decision before writing any code.

- [x] Confirm build strategy: **Clean Foundation + Selective Port** from `Bhavnagar-Ecom`
- [x] Lock working brand name (**TradeLyze**) & jewelry type (**Lab-grown diamond**)
- [x] Lock target market (**USA & Canada only**) & currency (**USD / CAD**)
- [x] Lock payments (**Cashfree International** + **PayPal Business India**, no COD)
- [x] Lock pricing model (**Full dynamic pricing** ported from `Bhavnagar-Ecom`)
- [x] Lock tech stack: **Next.js (latest, App Router) + TypeScript + Tailwind CSS (latest) + Supabase PostgreSQL + Drizzle ORM + ImageKit + Supabase Auth + Vercel + GitHub**
- [x] Lock notifications: **Resend (transactional email)** + **WhatsApp button**
- [x] Save decisions in `PROJECT_PLAN.md`

**Check Gate:** All Phase 0 decisions recorded and confirmed. ✅

---

## Phase 1 — Accounts & Clean Foundation Setup
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Set up a brand-new, clean, type-safe project connected to your new GitHub repo, Vercel project, and fresh Supabase project.

**What You Provided (All Complete):**
- GitHub repo `https://github.com/tradelyzetech/Tradelyzetech.git` connected & initial commit pushed
- New Vercel account `Tradelyze` (`team_QHA182k0afpFCFhlSzpTlnlr`) connected to Antigravity & linked to `tradelyzetech` GitHub org
- Supabase project `tradelyzetech` (`wdiqhmfdspanypeepgsk`, `us-east-1`) + publishable/secret keys + `DATABASE_URL` (Transaction pooler `:6543`)

**Tasks:**
- [x] Initialize fresh **Next.js 16.5.3 (App Router) + React 19.3.1 + TypeScript 5.9 + Tailwind CSS 4.3.5** project
- [x] Configure ESLint, TypeScript strict settings, and clean folder structure (`src/app`, `src/config`)
- [x] Create centralized config files:
  - [x] `src/config/brand.ts` (working name `TradeLyze`, placeholder contact/socials/domain via env)
  - [x] `src/config/currency.ts` (`USD` for USA, `CAD` for Canada, symbols & formatting)
- [x] Create clean `.env.example` (documented, no secrets) — `.env.local` pending Supabase keys
- [x] Verify `.gitignore` covers `.env*`, `env.txt`, build outputs, and temp files
- [x] Create `.env.local` (gitignored) with `tradelyzetech` (`us-east-1`) Supabase URL & keys
- [x] Initial local git commit created (`cb64b69` on `main`)
- [x] Push to GitHub `origin main` (`https://github.com/tradelyzetech/Tradelyzetech.git`) & link to new `Tradelyze` Vercel project (`tradelyzetech`, `prj_me2vmoRQ5Nl0Wc21LWyXXm1Yr9T9`, `iad1`, `https://tradelyzetech.vercel.app` — `READY`)
- [x] Reconnect Antigravity Vercel plugin to `Tradelyze` (`tradelyzetech`) & sync Supabase env vars
- [x] Create brand-new **Supabase** project `tradelyzetech` (`wdiqhmfdspanypeepgsk`, **`us-east-1`**, Postgres 17, `ACTIVE_HEALTHY`)
- [x] Add `DATABASE_URL` (Transaction pooler `:6543` URI) to `.env.local` & Vercel env vars *(note: use `prepare: false` in Drizzle `postgres.js` for PgBouncer transaction mode)*

**Check Gate:**
- [x] `npm run typecheck`, `npm run lint`, and `npm run build` pass with 0 errors
- [x] Live Vercel URL loads cleanly (`https://tradelyze-ecommerce.vercel.app` — `READY`)
- [x] Zero client brand strings (`iratva`, `Blush & Brilliance`, `Bhavnagar`) in code or configs
- [x] GitHub ↔ Vercel auto-deploy linked (`https://tradelyzetech.vercel.app`) & new Supabase project (`us-east-1`) connected with all env vars synced (TCP port `6543` reachable)

---

## Phase 2 — Database Schema & Drizzle ORM (Supabase PostgreSQL)
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Replace raw SQL files with a clean, typed, version-controlled Drizzle ORM schema on your new Supabase PostgreSQL database.

**What You Provided:**
- `DATABASE_URL` (Transaction pooler `:6543`, configured with `prepare: false` in `src/db/index.ts`)

**Tasks:**
- [x] Install and configure **Drizzle ORM** (`drizzle-orm`, `drizzle-kit`, `postgres`, `tsx`, `dotenv`)
- [x] Audited `Bhavnagar-Ecom/COMPLETE_DATABASE_SETUP.sql`, `supabase-rls-policies.sql`, and `lib/priceUtils.js` (fixed public RLS leaks & hardcoded admin email)
- [x] Designed & created typed Drizzle schema (`src/db/schema/` — 15 tables):
  - [x] `products` (full dynamic pricing inputs, diamond matrix, variants, SEO fields, ImageKit media, non-negative stock check)
  - [x] `collections` & `setting_styles`
  - [x] `pricing_config` (live 24K gold rate USD + `USD`/`CAD` FX rate + shipping thresholds)
  - [x] `orders` & `order_items` (currency snapshot, Cashfree/PayPal provider fields, `idempotency_key` unique, normalized items)
  - [x] `admin_users` (seeded with `tradelyzetech@gmail.com` as `owner`)
  - [x] `promo_codes`, `reviews`, `cart_items`, `wishlists`
  - [x] `custom_orders`, `contact_messages`, `newsletter_subscribers`, `homepage_settings`
- [x] Added proper DB **indexes** (all FKs covered, hot catalog & order lookup indexes)
- [x] Hardened Supabase **Row Level Security (RLS)** (`private.is_admin()`, zero exposed `SECURITY DEFINER` RPCs, zero permissive `USING (true)` on orders/carts/wishlists, single permissive policy per `(role, action)`)
- [x] Generated Drizzle migrations (`drizzle/0000_*.sql`, `0001_*.sql`) & applied migrations to Supabase (`us-east-1`)
- [x] Ran idempotent seed script (`npm run db:seed`) over live Transaction pooler

**Check Gate:**
- [x] All 15 tables, indexes, and RLS policies live & verified in Supabase (**Security Advisor: 0 warnings**)
- [x] Drizzle migration + seed script ran cleanly (`admin_users: 1`, `collections: 6`, `setting_styles: 10`, `products: 6`, `pricing_config: 1`, `homepage_settings: 1`)
- [x] `typecheck`, `lint`, and `next build` all pass with 0 errors

---

## Phase 3 — ImageKit CDN, Auth & Security Baseline
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Wire fast global media delivery via ImageKit, customer/admin authentication via Supabase Auth, and lock down server-side security rules.

**What You Provided (All Complete):**
- **ImageKit** keys saved in `.env.local` (gitignored) & synced to Vercel (`tradelyzetech`, `IMAGEKIT_PRIVATE_KEY` encrypted)

**Tasks:**
- [x] Installed `@supabase/supabase-js`, `@supabase/ssr`, `@imagekit/nodejs` (official latest SDK), and `zod`
- [x] Configured **ImageKit** helper (`src/lib/imagekit.ts`) & `next.config.ts` `remotePatterns` (`ik.imagekit.io`)
- [x] Built admin-only signed auth endpoint (`/api/admin/imagekit-auth`) & server upload route (`/api/admin/upload`) with strict MIME/size/folder validation
- [x] Built public custom-order reference image upload route (`/api/upload/custom-order`) with strict image MIME, 5 MB limit, and IP rate limit
- [x] Built reusable `<MediaImage />` & `<MediaVideo />` components (`src/components/media/`) with auto WebP/AVIF & zoom quality mode
- [x] Wired **Supabase Auth** (`@supabase/ssr`) with clean clients (`client.ts`, `server.ts`, `proxy.ts`, `admin.ts`):
  - [x] Next.js 16 `src/proxy.ts` scoped strictly to `/admin`, `/account`, `/wishlist`, `/api/admin`, `/auth` (keeps public pages edge-cacheable!)
  - [x] Isolated server-side `requireAdmin()` & `/api/admin/verify` (verifies JWT via `getUser()` + `admin_users` DB table)
- [x] Added security headers in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`)
- [x] Confirmed **zero** debug endpoints (no `/api/debug`, no `fs.writeFileSync`)

**Check Gate:**
- [x] Unauthenticated requests to `/api/admin/verify`, `/api/admin/imagekit-auth`, and `POST /api/admin/upload` return **`401`** (verified live)
- [x] `typecheck`, `lint`, and `next build` pass with 0 errors (`GET /` returns `200`)
- [x] Added ImageKit keys to `.env.local` & Vercel (`failed: []`); live smoke test verified signed auth (`AUTH_OK`), upload to `ik.imagekit.io/Tradelyzetech`, optimized **`image/webp`** delivery (`HTTP 200`), and cleanup (`CLEANUP_OK`)

---

## Phase 4 — Core Layout, Design System & Currency/WhatsApp
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Build the luxury visual shell, navigation, reusable UI primitives, country/currency switcher (`USD`/`CAD`), and WhatsApp button.

**What You Provided (All Complete):**
- Locked **Option 4 — Pure White × Imperial Plum Noir** (`#FFFFFF`, `#F7F4F6`, `#230F1D`, `#160812`, `#110D10`, `#5C535A`, `#E3DCE1`) — zero gold, silver, or warm/beige tones
- **WhatsApp Business number:** `+91 8320574683` (`918320574683`, saved in `.env.local` & Vercel)

**Tasks:**
- [x] Set up typography (`Cormorant Garamond` + `Inter` via `next/font/google`) and Option 4 Tailwind v4 theme tokens (`src/app/globals.css`)
- [x] Built modular TypeScript layout components (`src/components/layout/`):
  - [x] `AnnouncementBanner` (Imperial Plum Noir top bar, dismissible)
  - [x] `Navbar` (sticky pure-white header, categories, `US USD` / `CA CAD` selector, search, wishlist, account, cart badge, mobile menu)
  - [x] `Footer` (Velvet Noir deep footer, USA/Canada links, policies, WhatsApp concierge)
  - [x] `CartDrawer` (slide-over bag, free insured shipping meter, quantity controls, engraving display, WhatsApp help)
  - [x] `SearchOverlay` (debounced live search via `/api/search` querying Supabase via Drizzle ORM)
  - [x] `WhatsAppButton` (floating Imperial Plum Noir concierge button + `src/lib/whatsapp.ts` helpers)
  - [x] `StorefrontChrome` (automatically hides storefront chrome on `/admin` routes)
- [x] Built **Country / Currency Provider (`USD` / `CAD`)** using React 19 `useSyncExternalStore` + cookie persistence (keeps pages statically/ISR cacheable with zero hydration mismatch!)
- [x] Built **Cart Provider** using React 19 `useSyncExternalStore` + `localStorage` persistence
- [x] Ported typed **`StoneShapeIcons`** (`src/components/ui/StoneShapeIcons.tsx`)

**Check Gate:**
- [x] `typecheck`, `lint`, and `next build` pass with 0 errors (`/` remains static `○`)
- [x] Live smoke test verified `GET /` (`200`) and `GET /api/search?q=oval` (`200` returning `Solstice Oval Solitaire Ring` from Supabase `us-east-1`)
- [x] Zero warm, gold, or silver colors used anywhere in theme or layout

---

## Phase 5 — SEO-First Storefront Pages (SSR + ISR)
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Build every customer-facing page as clean, fast, SEO-first Server Components with proper caching, metadata, and structured data.

**Tasks:**
- [x] Ported **dynamic pricing engine (`src/lib/pricing.ts`)** & **SKU generator (`src/lib/sku.ts`)** in strict TypeScript (unit check passed: 14K/18K/Platinum, size-weight override, diamond price matrix, USD↔CAD)
- [x] Built cached Drizzle catalog data layer (`src/lib/catalog.ts`) with `unstable_cache` (`revalidate: 300`, tags `["catalog", "pricing", "homepage"]`)
- [x] **Homepage (`/`)** — Server-rendered with **5m ISR caching** (NO `force-dynamic`): Hero, Trust Bar, Signature Collection (live DB + dynamic pricing), Bespoke Lookbook, Collections grid, Diamond Shapes, Setting Styles, Why Lab-Grown, Client Stories
- [x] **Shop / Catalog (`/shop`)** — Server-fetched with **5m ISR** + modular `ShopCatalogClient` & `ProductCard` (category, collection, shape, setting style, karat, sort)
- [x] **Product Detail (`/shop/[slug]`)** — **Server Component shell (`generateStaticParams`, 5m ISR)** + modular client components:
  - [x] `ProductGallery` (ImageKit gallery, zoom lightbox, video support)
  - [x] `ProductConfigurator` (karat/colour/shape/carat/size, live dynamic pricing breakdown, engraving, **USA ZIP & Canada Postal Code** estimator via `/api/estimate-delivery`, Add to Bag, Buy Now, WhatsApp inquiry)
  - [x] `ProductReviews` (approved reviews & rating summary)
  - [x] Dynamic `generateMetadata` (title, description, canonical, OpenGraph/Twitter) + valid **Product JSON-LD Schema**
- [x] Supporting & Policy Pages (all SSR with SEO metadata): `/about`, `/our-craft`, `/why-lab-grown`, `/learn`, `/certificate`, `/size-guide`, `/care`, `/offers`, `/custom-order`, `/contact`, `/track-order`, `/faq`, `/shipping-warranty`, `/privacy-policy`, `/terms-and-conditions`, `/return-refund-policy`
- [x] Dynamic **`src/app/sitemap.ts`** (all active DB products + static pages, `BRAND_CONFIG.siteUrl`, 5m ISR) + branded `not-found.tsx` & `error.tsx`

**Check Gate:**
- [x] `typecheck`, `lint`, and `next build` pass with 0 errors (34/34 pages prerendered with 5m ISR)
- [x] Live check confirmed full SSR HTML + valid **Product JSON-LD** (`@type: Product`, `sku: TLZ-RNG-001`, `price: 1844`, `InStock`) on `/shop/solstice-oval-solitaire-ring`
- [x] `/sitemap.xml` includes active DB products & zero client brand leaks; `/robots.txt` clean
- [x] `/api/estimate-delivery` verified for both US ZIP (`10001`) and CA Postal (`M5V 2T6`)

---

## Phase 6 — Cart, Account, Checkout, Payments & Emails
**Status:** `[~] IN PROGRESS`
**Goal:** Complete a bulletproof end-to-end buying journey with hardened server-side pricing, Cashfree International + PayPal Business (India), atomic stock updates, PDF invoices, and Resend emails.

**What You Need to Provide (to close Phase 6):**
- **Cashfree International** sandbox credentials (`CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_WEBHOOK_SECRET`)
- **PayPal Business (India)** sandbox credentials (`NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_WEBHOOK_ID`)
- **Resend** API key (`RESEND_API_KEY`) & optional sender address (`onboarding@resend.dev` works for testing)

**Tasks:**
- [x] Customer pages: `/account/login`, `/account/register`, `/account/reset-password`, `/account` (order history), `/wishlist`, `/cart`, `/checkout`, `/order-confirmed/[id]`
- [x] Upgraded live DB-backed forms: `/track-order` (requires orderNumber + matching email), `/contact`, `/custom-order` (with ImageKit upload), `/api/newsletter`
- [x] Server-side **Checkout Quote API** (`src/lib/checkout/quote.ts` + `/api/checkout/quote`) — recalculates dynamic prices, diamond matrix, promo codes, shipping & `USD`/`CAD` strictly from DB (never trusts client amounts!)
- [x] Clean **Payment Adapter Layer**:
  - [x] **Cashfree International** (`src/lib/payments/cashfree.ts` + `/api/checkout/cashfree/create` + `/api/webhooks/cashfree` timing-safe HMAC verification)
  - [x] **PayPal Business (India)** (`src/lib/payments/paypal.ts` + `/api/checkout/paypal/create` + `/api/checkout/paypal/capture` + `/api/webhooks/paypal`)
- [x] **Atomic Order & Stock Transaction** (`src/lib/checkout/orders.ts` inside `db.transaction()`): `idempotencyKey` dedupe, conditional `stock_quantity >= qty` decrement, atomic promo usage increment, full price-breakdown snapshot
- [x] Branded **PDF Invoice Generator** (`src/lib/invoice.ts` using `jspdf` + `jspdf-autotable` in Option 4 Plum Noir theme)
- [x] **Resend Transactional Emails** (`src/lib/email.ts`: order confirmation, shipping status update, custom-order & contact inquiry alerts)

**Check Gate:**
- [x] `typecheck`, `lint`, and `next build` pass with 0 errors (**50/50 routes built clean**)
- [x] Live probe verified: tampered `unitPrice: 1` rejected (`$1844 USD` / `3342.36 CAD` computed from DB), Cashfree & PayPal webhooks return `401` on invalid signature, fake order track returns `404`
- [ ] Sandbox test order with **Cashfree International** keys
- [ ] Sandbox test order with **PayPal Business (India)** keys
- [ ] Live **Resend** email send check

---

## Phase 7 — Admin Dashboard (`/admin`)
**Status:** `[x] DONE` (2027-01-01)
**Goal:** Give you a fast, secure, typed back-office to run your entire jewelry store without touching code.

**Tasks:**
- [x] Admin auth shell: `/admin/login`, `/admin/reset-password`, `src/components/admin/AdminSidebar.tsx`, `src/app/admin/layout.tsx`
- [x] Dashboard overview (`/admin`): USD/CAD revenue, active catalog count, low-stock alerts, live gold/FX config, pending inquiries
- [x] **Products manager** (`/admin/products`, `/new`, `/edit/[id]`) + modular `ProductForm.tsx` (full dynamic pricing inputs, variants, SEO fields, **ImageKit** image/video uploader)
- [x] **Collections** (`/admin/collections`) & **Setting Styles** (`/admin/setting-styles`)
- [x] **Gold Rate & FX Rates** (`/admin/gold-rate`): live 24K USD/g rate + USD→CAD rate + shipping thresholds → triggers **`revalidateTag` + `revalidatePath`** automatically
- [x] **Orders manager** (`/admin/orders`): status updates, tracking number, Resend customer email hook, one-click **jsPDF Invoice download**
- [x] **Promo Codes** (`/admin/promo-codes`): create/pause/delete coupons with % discount & minimum USD order
- [x] **Inquiries & Reviews** (`/admin/inquiries`): custom orders, contact messages, review moderation
- [x] **Reports & Export** (`/admin/reports`): CSV accounting export
- [x] **Admin Users** (`/admin/admins`): owner-only add/remove admin accounts (cannot remove self)
- [x] All 9 `/api/admin/*` routes strictly protected by server-side `requireAdmin()`

**Check Gate:**
- [x] `typecheck`, `lint`, and `next build` pass with 0 errors (**69/69 routes built clean**)
- [x] Live probe verified **all 8 `/api/admin/*` endpoints return `401`**, `/admin` redirects `307 → /admin/login?next=%2Fadmin`, `/admin/login` returns `200`
- [x] Automatic ISR cache invalidation wired into product, collection, setting-style, and gold/FX rate updates

---

## Phase 8 — Performance, Load Readiness & Launch QA
**Status:** `[~] QA READY` (2027-01-01 — all code/security/caching QA green; external launch actions listed below)
**Goal:** Verify speed, SEO, security, reliability under traffic, and production readiness before going live.

**Automated QA Completed & Verified:**
- [x] **Secrets & leak scan:** Only `.env.example` tracked in git; zero `.env.local`, `env.txt`, `debug-output.json`, hardcoded secrets, `iratva`/`Blush & Brilliance`/`dipak08v14`, or `fs.writeFileSync` in `src/`
- [x] **Modular codebase check:** Largest file is `ProductConfigurator.tsx` (554 lines vs `Bhavnagar-Ecom`'s 1,836-line monolith); zero `force-dynamic` on any public storefront page
- [x] **Supabase Security Advisor:** **`0` warnings (`lints: []`)**
- [x] **Vercel env vars (`tradelyzetech`):** All **11** core env vars verified (`DATABASE_URL`, `SUPABASE_SECRET_KEY`, `IMAGEKIT_PRIVATE_KEY` encrypted across prod/preview/dev)
- [x] **Heavy-load ISR cache headers verified live:** `/`, `/shop`, and `/shop/solstice-oval-solitaire-ring` all return `Cache-Control: s-maxage=300, stale-while-revalidate=31535700` + `X-Nextjs-Cache: HIT`
- [x] **Security headers verified live:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, `Permissions-Policy`
- [x] **Build & routes verified:** `typecheck`, `lint`, and clean `next build` → **0 errors, 0 warnings, 73/73 routes**, branded `404` returns HTTP `404`

**Remaining Launch-Day Manual Actions:**
- [ ] Push local commits from **GitHub Desktop** to `tradelyzetech/Tradelyzetech` so Vercel deploys all **73 routes** live
- [ ] Create Auth user `tradelyzetech@gmail.com` in **Supabase Dashboard → Authentication → Users → Add User** (to sign in at `/admin/login`)
- [ ] Add **Cashfree International**, **PayPal Business (India)**, and **Resend** keys → run sandbox test orders + email test (closes Phase 6)
- [ ] Upload real product photos/videos via `/admin/products` → **ImageKit**
- [ ] Swap final **brand name** (`src/config/brand.ts`) & custom **domain** (`NEXT_PUBLIC_SITE_URL` + Vercel Domains), run Google Rich Results Test, and submit `/sitemap.xml` in **Google Search Console**
- [ ] Configure usage/budget alerts on ImageKit, Supabase, Resend, and Vercel
- [ ] Switch payment gateways from Sandbox → Live and run 1 small real test order (+ refund check)

---

## Phase Log / Notes
- **2027-01-01:** Created `PROJECT_PLAN.md` and `PHASES_TRACKER.md`. Phase 0 locked and complete.
- **2027-01-01:** Completed **Phase 8 QA** — Secrets/leak scan clean, Supabase Security Advisor `0` warnings, 11 Vercel env vars verified, ISR `s-maxage=300` + `X-Nextjs-Cache: HIT`, all 5 security headers, branded `404`, and 69/69 routes verified. Only external launch-day items (push to GitHub, Supabase Auth user, Cashfree/PayPal/Resend keys, final domain/brand, Search Console, alerts) remain.
- **2027-01-01:** Completed **3-Batch UI & Catalog Transplant (Option 4 Plum Noir)** from `Bhavnagar-Ecom` onto TradeLyze's hardened engine:
  - **Batch A (`a93265f`):** Mirrored all 29 studio/editorial images & hero video to ImageKit CDN (`ik.imagekit.io/Tradelyzetech/tradelyze/...`); seeded 6 collections, 15 setting styles, and 10 rich ImageKit-backed products into Supabase.
  - **Batch B (`64c3b84`):** Upgraded marquee `AnnouncementBanner`, mega-menu `Navbar`, 5-column Velvet Noir `Footer`, and full 9-section editorial homepage with `Hero` video.
  - **Batch C:** Upgraded `ProductCard` (`5/4` hover swap, savings badge, colour swatches), rebuilt all 8 editorial pages (`/about`, `/our-craft`, `/why-lab-grown`, `/learn`, `/certificate`, `/size-guide`, `/care`, `/offers`) in Plum Noir with ImageKit photography, cleared stale `.next` cache, and rebuilt **73/73 routes** cleanly with all 10 new product slugs prerendered (`5m` ISR).
- **2027-01-02:** Completed all **9/9 verbatim `Bhavnagar-Ecom` Port Steps** (see [PORT_TRACKER.md](./PORT_TRACKER.md)): Step 1 pricing parity (`6d76385`), Step 2 chrome (`e2fa26c`), Step 3 9-section homepage (`1cd88f7`), Step 4 `/shop` & `/shop/[slug]` (`072bf96`), Step 5 8 editorial pages + `/connect` (`a2e1c29`), Step 6 8 forms/tracking/policy pages (`bee8eae`), Step 7 8 commerce/account pages (`83786ab`), Step 8 admin dashboard polish (`f8c7d65`), and Step 9 final full-site QA, polish fixes, leak/color/core-diff audits, and clean **73/73-route** rebuild. Only external launch-day actions remain (push via GitHub Desktop, Supabase Auth user, Cashfree/PayPal/Resend keys, real product media, final brand/domain, Search Console, usage alerts).
