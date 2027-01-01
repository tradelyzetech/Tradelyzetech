import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import { getAllActiveProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/shop/ProductCard";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Private Offers & Privileges",
  description: `Explore seasonal savings, complimentary engraving, and insured express delivery across the USA & Canada at ${BRAND_CONFIG.name}.`,
  alternates: { canonical: "/offers" },
};

const PRIVILEGES = [
  {
    icon: ShieldCheck,
    title: "Complimentary Insured Shipping",
    description:
      "Free full-value insured express delivery across the United States & Canada on qualifying orders over $500 USD.",
  },
  {
    icon: Gift,
    title: "Complimentary Engraving",
    description:
      "Personalize eligible rings and bands with up to 24 characters — dates, initials, or a private message — at no extra fee.",
  },
  {
    icon: Sparkles,
    title: "Transparent Direct Pricing",
    description:
      "Every piece is priced directly from live metal rates, certified diamond grades, and master craftsmanship with zero retail markup.",
  },
] as const;

export default async function OffersPage() {
  const allProducts = await getAllActiveProducts();
  const discountedProducts = allProducts.filter(
    (p) => p.comparePriceUsd !== null && p.comparePriceUsd > p.livePriceUsd
  );
  const showcaseProducts =
    discountedProducts.length > 0
      ? discountedProducts
      : allProducts.filter((p) => p.isFeatured).slice(0, 4);
  const hasDiscounts = discountedProducts.length > 0;

  return (
    <div className="w-full bg-pure-white text-ink">
      {/* Hero Band */}
      <section className="w-full bg-plum-noir px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-20 text-pure-white">
        <div className="max-w-3xl space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-pure-white/70">
            Client Privileges
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light leading-[1.08]">
            Private Offers &amp; Editions
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-pure-white/80">
            Curated seasonal savings paired with complimentary engraving and
            insured express courier delivery throughout the United States &amp;
            Canada.
          </p>
        </div>
      </section>

      {/* Privileges Strip */}
      <section className="w-full border-b border-border-pearl bg-pearl px-4 sm:px-6 lg:px-8 xl:px-10 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PRIVILEGES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-plum-noir/25 bg-pure-white text-plum-noir">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-xl font-medium text-ink">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Discounted / Featured Catalog Grid */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-16 md:py-20">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-plum-noir">
              {hasDiscounts ? "Limited Savings" : "Signature Highlights"}
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-light text-ink">
              {hasDiscounts
                ? `Currently Featured Offers (${discountedProducts.length})`
                : "Most-Requested Designs"}
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-plum-noir hover:text-velvet-noir transition-colors"
          >
            <span>View Full Collection</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {showcaseProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {showcaseProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="border border-border-pearl bg-pearl p-12 text-center">
            <p className="font-serif text-2xl font-light text-ink">
              New seasonal privileges are arriving soon.
            </p>
            <p className="mt-2 text-sm text-muted">
              Browse the full collection or speak with our concierge for bespoke
              pricing.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-plum-noir px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-pure-white hover:bg-velvet-noir transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
