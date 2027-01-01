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
| **Phase 5** | SEO-First Storefront Pages (SSR + ISR) | `[ ] PENDING` | — |
| **Phase 6** | Cart, Account, Checkout, Payments & Emails | `[ ] PENDING` | — |
| **Phase 7** | Admin Dashboard (`/admin`) | `[ ] PENDING` | — |
| **Phase 8** | Performance, Load Readiness & Launch QA | `[ ] PENDING` | — |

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
**Status:** `[ ] PENDING`
**Goal:** Build every customer-facing page as clean, fast, SEO-first Server Components with proper caching, metadata, and structured data.

**What You Need to Provide:**
- Any copy/policy tweaks (shipping rules for USA & Canada, warranty, return window)

**Tasks:**
- [ ] Port **dynamic pricing utility (`src/lib/pricing.ts`)** & **SKU generator (`src/lib/sku.ts`)** in strict TypeScript with unit tests covering USD & CAD, gold rate, weight, making charges, and diamond matrix
- [ ] **Homepage (`/`)** — Server-rendered with **ISR caching** (NO `force-dynamic` / `revalidate = 0`):
  - [ ] Hero, TrustBar, FeaturedProducts, BespokeLookbook, CategoryEditorialShowcase, DiamondShapeBar, SettingStyleShowcase, WhyLabGrown, Testimonials
- [ ] **Shop / Catalog (`/shop`)** — Server-fetched initial products + smooth client filtering/sorting/pagination (split into small components, NOT 1,400 lines)
- [ ] **Product Detail (`/shop/[slug]`)** — **Server Component shell** + modular interactive client components:
  - [ ] Gallery/zoom/video via ImageKit
  - [ ] Karat/metal color/size/diamond shape/carat variant selectors + live dynamic pricing
  - [ ] Engraving options
  - [ ] **USA ZIP & Canada Postal Code** delivery estimator
  - [ ] Reviews section + Related products + WhatsApp "Ask about this piece"
  - [ ] Dynamic `generateMetadata` (title, description, canonical, OpenGraph/Twitter image)
  - [ ] **Product JSON-LD Schema** (name, image, SKU, price, currency, availability, aggregateRating)
- [ ] Supporting & Trust Pages (with proper metadata):
  - [ ] `/about`, `/our-craft`, `/why-lab-grown`, `/learn`, `/certificate`, `/size-guide`, `/care`, `/offers`, `/custom-order`, `/contact`, `/track-order`, `/faq`
  - [ ] Legal: `/privacy-policy`, `/terms-and-conditions`, `/return-refund-policy`, `/shipping-warranty`
- [ ] Dynamic **`src/app/robots.ts`** and **`src/app/sitemap.ts`** driven strictly by `NEXT_PUBLIC_SITE_URL` (includes all active products + static pages)
- [ ] Branded `not-found.tsx` (`404`) and `error.tsx` pages

**Check Gate:**
- [ ] Viewing page source on `/shop/[slug]` shows full product title, description, price, HTML content, and valid **Product JSON-LD**
- [ ] `robots.txt` and `sitemap.xml` render dynamically with zero hardcoded client domains
- [ ] No oversized monolithic page files; clean ISR caching enabled on homepage & catalog

---

## Phase 6 — Cart, Account, Checkout, Payments & Emails
**Status:** `[ ] PENDING`
**Goal:** Complete a bulletproof end-to-end buying journey with hardened server-side pricing, Cashfree International + PayPal Business (India), atomic stock updates, PDF invoices, and Resend emails.

**What You Need to Provide:**
- **Cashfree International** sandbox/live credentials (`APP_ID`, `SECRET_KEY`, webhook secret)
- **PayPal Business (India)** sandbox/live credentials (`CLIENT_ID`, `CLIENT_SECRET`, webhook ID)
- **Resend** API key & verified sender email/domain (once domain is ready; sandbox email works for testing)

**Tasks:**
- [ ] Customer pages: `/account/login`, `/account/register`, `/account/reset-password`, `/account` (orders/profile), `/wishlist`, `/cart`
- [ ] Server-side **Checkout Quote API** (shared pricing engine):
  - [ ] Fetches latest product, variant, gold rate, FX rate (`USD`/`CAD`), and promo code **from DB**
  - [ ] Calculates subtotal, discount, insured shipping, and final total **on the server** (ignores any client-sent `amount`)
- [ ] Build clean **Payment Adapter Layer**:
  - [ ] **Cashfree International** order creation + server verification + webhook handler
  - [ ] **PayPal Business (India)** order creation + server capture + webhook handler
  - [ ] Confirm USD/CAD currency handling & export/buyer compliance details for both gateways
- [ ] **Atomic Order & Stock Transaction** (Drizzle `db.transaction()`):
  - [ ] Verify stock >= ordered quantity
  - [ ] Decrement stock atomically (prevents overselling under concurrent buyers)
  - [ ] Mark promo code usage count safely
  - [ ] Save order with full price-breakdown snapshot & idempotency protection
- [ ] Order confirmation page (`/order-confirmed/[id]`) & Order tracking page (`/track-order`)
- [ ] Port & upgrade **PDF Invoice Generator** (`USD`/`CAD` + TradeLyze branding)
- [ ] **Resend Transactional Emails**:
  - [ ] Order confirmation email (customer + admin copy)
  - [ ] Order status/shipping update email
  - [ ] Custom-order & contact form notification emails

**Check Gate:**
- [ ] Sandbox test order passes end-to-end with **Cashfree International** (USD & CAD)
- [ ] Sandbox test order passes end-to-end with **PayPal Business (India)** (USD & CAD)
- [ ] Tampering with cart price/total from browser is rejected by server
- [ ] Duplicate webhook / rapid double-click does NOT create duplicate orders or double-decrement stock
- [ ] Transactional emails & PDF invoice generate cleanly

---

## Phase 7 — Admin Dashboard (`/admin`)
**Status:** `[ ] PENDING`
**Goal:** Give you a fast, secure, typed back-office to run your entire jewelry store without touching code.

**Tasks:**
- [ ] Admin login (`/admin/login`) & password reset (strictly protected by `requireAdmin()` server-side)
- [ ] Dashboard overview (`/admin`): key revenue (`USD`/`CAD`), order counts, low-stock alerts
- [ ] **Products manager** (`/admin/products` + `new` + `edit`): full dynamic pricing fields, diamond matrix, variants, SEO meta fields, **ImageKit** image/video uploader
- [ ] **Collections** (`/admin/collections`) & **Setting Styles** (`/admin/setting-styles`)
- [ ] **Gold Rate & Currency FX Rates** (`/admin/gold-rate`): update live gold rate + `USD`/`CAD` rate → triggers **ISR cache revalidation** automatically
- [ ] **Orders manager** (`/admin/orders`): view snapshots, update status/tracking, send shipping update email via Resend, download PDF invoice
- [ ] **Promo Codes** (`/admin/promo-codes`): create/edit/toggle coupons with caps & expiry
- [ ] **Custom Orders / Contact Inquiries / Reviews moderation**
- [ ] **Reports & Export** (`/admin/reports`): sales export (CSV/XLSX)
- [ ] **Admin Users** (`/admin/admins`): invite/remove admins safely

**Check Gate:**
- [ ] Create new product with ImageKit photos → appears live on `/shop` and `/shop/[slug]` with SEO schema
- [ ] Update gold rate / FX rate → storefront prices refresh automatically via revalidation
- [ ] Update order status → customer sees update on `/track-order` and receives Resend email
- [ ] Non-admin user cannot access any `/admin` page or `/api/admin/*` route

---

## Phase 8 — Performance, Load Readiness & Launch QA
**Status:** `[ ] PENDING`
**Goal:** Verify speed, SEO, security, reliability under traffic, and production readiness before going live.

**What You Need to Provide:**
- Final **brand name** (if renamed from `TradeLyze`) & custom **domain name**
- Production keys for Supabase, ImageKit, Cashfree, PayPal, and Resend

**Tasks:**
- [ ] Swap final brand name in `src/config/brand.ts` (if changed) & point `NEXT_PUBLIC_SITE_URL` to live domain
- [ ] Run **Lighthouse & Core Web Vitals** check on mobile & desktop (Home, Shop, Product page)
- [ ] Validate SEO: Google Rich Results Test (Product JSON-LD), OpenGraph previews, `robots.txt`, `sitemap.xml`
- [ ] Submit sitemap in **Google Search Console**
- [ ] Full security review: secrets scan, RLS check, admin route checks, payment webhook checks, no leftover test/debug routes
- [ ] Test heavy-load caching headers (`CDN` / `ISR` hits verified on homepage, shop, and product pages)
- [ ] Set up **usage/budget alerts** on ImageKit, Supabase, Resend, and Vercel
- [ ] Switch payment gateways from Sandbox → Live and run 1 small real test order (+ refund check)
- [ ] Full mobile QA (iOS Safari + Android Chrome) across browse → cart → checkout → tracking

**Check Gate:**
- [ ] Every item above green ✅
- [ ] **Ready for Public Launch!**

---

## Phase Log / Notes
- **2027-01-01:** Created `PROJECT_PLAN.md` and `PHASES_TRACKER.md`. Phase 0 locked and complete.
- **2027-01-01:** Completed **Phase 4** — Option 4 **Pure White × Imperial Plum Noir** palette locked, WhatsApp `918320574683` saved locally & on Vercel, full layout shell + `useSyncExternalStore` Currency (`USD`/`CAD`) & Cart providers + live `/api/search` verified. Waiting for user go-ahead to start Phase 5.
