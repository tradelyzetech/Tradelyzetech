# TradeLyze — Jewelry E-Commerce Master Plan

> **Status:** Phase 0 **LOCKED** (2027-01-01)
> **Build Strategy:** Clean Foundation + Selective Port from `Bhavnagar-Ecom`
> **Rule:** Go phase by phase. Verify each check gate before starting the next phase.

---

## Phase 0 — Locked Decisions

| Area | Locked Decision | Notes |
| :--- | :--- | :--- |
| **Brand Name (working)** | **TradeLyze** | Keep in one central config file (`src/config/brand.ts` or similar) so renaming later takes seconds. |
| **Domain** | *Pending* | Store in `NEXT_PUBLIC_SITE_URL` env var (never hardcoded in `robots.ts` or `sitemap.ts`). |
| **Jewelry Type** | **Lab-Grown Diamond Jewelry** | Fine jewelry storefront experience. |
| **Target Market** | **USA & Canada only** | Not selling in India. |
| **Currency** | **Country-wise: USD (USA) & CAD (Canada)** | Auto/selector based on country, consistent across catalog, cart, checkout, invoices, and emails. |
| **Payments** | **1. Cashfree International**<br>**2. PayPal Business (India)** | Clean payment adapter layer supporting both, with server-side amount calculation & signature/webhook verification. No COD. |
| **Pricing Model** | **Full Dynamic Pricing (ported from `Bhavnagar-Ecom`)** | Live gold rate + weight + making charges + diamond price matrix + size/karat variants. Upgraded to TypeScript, USD/CAD conversion, and strict server-side recalculation at checkout. |
| **Framework** | **Next.js (latest, App Router) + TypeScript** | Latest React; Server Components + ISR caching for SEO & heavy traffic. |
| **Styling** | **Tailwind CSS (latest)** | **Option 4 — Pure White × Imperial Plum Noir** (`#FFFFFF`, `#F7F4F6`, `#230F1D`, `#160812`, `#110D10`, `#5C535A`, `#E3DCE1`) — zero warm, gold, or silver tones. |
| **Database** | **PostgreSQL (New Supabase Project)** | Completely separate from the client's `Bhavnagar-Ecom` DB and keys. |
| **ORM** | **Drizzle ORM** | 100% free, lightweight, fast serverless cold starts, typed schema & migrations. |
| **Image CDN** | **ImageKit** | Free tier: 20 GB/mo bandwidth, 3 GB storage, auto WebP/AVIF, global CDN delivery. Set up usage alerts before launch. |
| **Auth** | **Supabase Auth** | Customer accounts + server-verified admin role checks (no extra auth cost). |
| **Hosting & VCS** | **Vercel + GitHub** | New clean GitHub repo linked to a new Vercel project. |
| **Transactional Email** | **Resend** | Order confirmations, shipping updates, custom-order inquiries, contact form. |
| **Customer Chat / Inquiry** | **WhatsApp Button** | Direct WhatsApp inquiry/chat integration on storefront & product pages. |

---

## Reference Audit Notes (`Bhavnagar-Ecom`)

### What to Port (Upgraded to TypeScript & Modular Components)
- Storefront routes: `/`, `/shop`, `/shop/[slug]`, `/cart`, `/checkout`, `/wishlist`, `/account`, `/track-order`, `/custom-order`, `/certificate`, `/size-guide`, `/care`, `/learn`, `/offers`, `/why-lab-grown`, legal/policy pages.
- Admin dashboard (`/admin`): Products, collections, setting styles, live gold rate, orders, promo codes, reports, admin management.
- Jewelry logic: Dynamic pricing (`priceUtils`), SKU generation (`skuUtils`), PDF invoices (`invoiceGenerator`), diamond shapes & setting styles, engraving options, reviews, ZIP/Postal code estimator.

### What Must Be Fixed (Do NOT Copy As-Is)
1. **SEO:** `app/shop/page.jsx` and `app/shop/[slug]/page.jsx` are `'use client'` in the client repo → Must use **Server Components + `generateMetadata` + OpenGraph + Product JSON-LD schema** (price, currency, availability, ratings).
2. **Domain Hygiene:** Remove all hardcoded client brand names/domains (`iratva`, `Blush & Brilliance`, `localhost:3000` fallback).
3. **Caching & Scale:** Replace `dynamic = "force-dynamic"` / `revalidate = 0` on homepage & shop with proper **ISR / tag-based revalidation**.
4. **Checkout Security:** Never trust client-sent `amount` or `orderData`. Recalculate totals from DB on the server, verify payment webhooks/signatures, and decrement stock inside an **atomic DB transaction**.
5. **Storage & Media:** Replace direct Supabase Storage uploads with **ImageKit** signed uploads & optimized delivery.
6. **Code Structure:** Split giant monolithic pages (1,400–1,800 lines) into clean, typed, reusable components.
7. **Hygiene:** Never include `/api/debug` (`fs.writeFileSync`), `puppeteer` in unnecessary deps, or `env.txt` with real secrets.

---

## Master Execution Plan (Check & Verify One by One)

- [x] **Phase 0 — Brand, Business & Stack Lock** *(Complete — this document)*
- [ ] **Phase 1 — Accounts & Clean Foundation Setup**
  - [ ] Fresh Next.js (latest) + TypeScript + Tailwind CSS (latest) scaffold
  - [ ] Connect new GitHub repo + Vercel project (preview deploys working)
  - [ ] Connect new Supabase project + clean `.env.local` & `.env.example`
  - [ ] Central brand config (`TradeLyze`) & currency config (`USD` / `CAD`)
  - *Check gate:* Clean build, type-check passes, preview URL live on Vercel.
- [ ] **Phase 2 — Database Schema & Drizzle ORM (Supabase PostgreSQL)**
  - [ ] Convert `COMPLETE_DATABASE_SETUP.sql` into typed Drizzle schema with proper indexes & RLS
  - [ ] Tables: products, variants/matrices, collections, setting styles, gold rates, orders, order items, users, admins, promo codes, reviews, wishlist, custom orders, newsletter/contact
  - [ ] Drizzle migrations + safe seed script
  - *Check gate:* Migrations pushed, seeded, verified in Supabase.
- [ ] **Phase 3 — ImageKit CDN, Auth & Security Baseline**
  - [ ] ImageKit signed upload endpoint (admin-only) + optimized image/video helper component
  - [ ] Supabase Auth wiring (customer session + isolated server-side admin verification)
  - [ ] `next.config` image config & security headers (no debug routes)
  - *Check gate:* Test admin image upload loads fast from ImageKit CDN; unauthorized requests rejected.
- [ ] **Phase 4 — Core Layout & Design System**
  - [ ] Brand typography, colors, Navbar, Footer, CartDrawer, SearchOverlay, AnnouncementBanner
  - [ ] Country/currency switcher (`US $ USD` / `CA $ CAD`) + WhatsApp floating/inquiry button
  - *Check gate:* Desktop + mobile layout verified.
- [ ] **Phase 5 — SEO-First Storefront Pages (SSR + ISR)**
  - [ ] Homepage (server-rendered + ISR)
  - [ ] `/shop` catalog (filters, sorting, pagination, clean URLs)
  - [ ] `/shop/[slug]` product page (SSR shell, interactive gallery/variants/engraving/ZIP-Postal check, `generateMetadata`, Product JSON-LD)
  - [ ] Supporting & policy pages (About, Craft, Learn, Why Lab-Grown, Certificate, Size Guide, Care, Offers, Custom Order, Contact, Track Order, Policies)
  - [ ] Dynamic `robots.ts` & `sitemap.ts` using `NEXT_PUBLIC_SITE_URL`
  - *Check gate:* View-source shows full SSR HTML, meta tags, and valid JSON-LD.
- [ ] **Phase 6 — Cart, Account, Checkout, Payments & Emails**
  - [ ] Customer login/register/reset/account/wishlist/order history
  - [ ] Hardened server-side dynamic price recalculation (`USD` / `CAD`) + promo validation
  - [ ] **Cashfree International** integration + webhook verification
  - [ ] **PayPal Business (India)** integration + server capture verification
  - [ ] Atomic DB transaction for order creation & stock decrement
  - [ ] Order confirmation, tracking, PDF invoices & **Resend** emails
  - *Check gate:* End-to-end test orders pass for both Cashfree & PayPal; tampered amount rejected; stock decrements once.
- [ ] **Phase 7 — Admin Dashboard (`/admin`)**
  - [ ] Products, collections, setting styles, live gold rate & FX rate (USD/CAD)
  - [ ] Orders, tracking updates, promo codes, reports, admin management
  - [ ] ImageKit upload inside Product & Collection forms
  - *Check gate:* Full create/edit/upload/order-status workflow verified live.
- [ ] **Phase 8 — Performance, Load Readiness & Launch QA**
  - [ ] Lighthouse & Core Web Vitals audit (mobile & desktop)
  - [ ] Google SEO / Rich Results schema check
  - [ ] Security audit, error pages (`404` / `500`), production env vars on Vercel
  - [ ] ImageKit / Supabase / Resend usage alerts configured
  - *Check gate:* Production checklist 100% green before launch.

---

## Pending Details to Collect When Needed
- Final brand name & custom domain (swap later in central config + env)
- New Supabase project credentials (Phase 1)
- ImageKit account keys (Phase 3)
- WhatsApp business number (Phase 4)
- Cashfree International sandbox/live credentials (Phase 6)
- PayPal Business (India) sandbox/live credentials (Phase 6)
- Resend API key & verified sender domain (Phase 6)
