import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { BRAND_CONFIG } from "@/config/brand";
import {
  getAllActiveProducts,
  getApprovedReviewsForProduct,
  getPricingConfig,
  getProductBySlug,
} from "@/lib/catalog";
import { ProductConfigurator } from "@/components/product/ProductConfigurator";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductCard } from "@/components/shop/ProductCard";

export const revalidate = 300;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await getAllActiveProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Piece Not Found" };
  }

  const title = product.seoTitle || product.name;
  const description =
    product.seoDescription ||
    product.description ||
    `Shop ${product.name} in ${product.karat} gold with certified lab-grown diamonds at ${BRAND_CONFIG.name}.`;
  const canonical = `/shop/${product.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${BRAND_CONFIG.name}`,
      description,
      url: `${BRAND_CONFIG.siteUrl}${canonical}`,
      type: "website",
      images: product.images[0] ? [{ url: product.images[0], alt: product.name }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${BRAND_CONFIG.name}`,
      description,
      images: product.images[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, pricingConfig, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getPricingConfig(),
    getAllActiveProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const reviewData = await getApprovedReviewsForProduct(product.id);
  const related = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  // Valid Schema.org Product JSON-LD for Google Rich Results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.seoDescription || product.description || undefined,
    sku: product.sku || undefined,
    image: product.images.length > 0 ? product.images : undefined,
    brand: {
      "@type": "Brand",
      name: BRAND_CONFIG.name,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      url: `${BRAND_CONFIG.siteUrl}/shop/${product.slug}`,
      priceCurrency: "USD",
      price: product.livePriceUsd,
      availability:
        product.stockQuantity > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/MadeToOrder",
      itemCondition: "https://schema.org/NewCondition",
    },
    ...(reviewData.count > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: reviewData.average,
            reviewCount: reviewData.count,
          },
        }
      : {}),
  };

  return (
    <div className="bg-pure-white text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          <Link href="/" className="hover:text-plum-noir">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/shop" className="hover:text-plum-noir">
            Shop
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="truncate text-ink">{product.name}</span>
        </nav>

        <ProductConfigurator
          product={product}
          pricingConfig={pricingConfig}
          reviewCount={reviewData.count}
          reviewAverage={reviewData.average}
        />

        <ProductReviews
          reviews={reviewData.reviews}
          count={reviewData.count}
          average={reviewData.average}
        />

        {related.length > 0 ? (
          <section className="mt-20 border-t border-border-pearl pt-16">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted">
                  Complete Your Collection
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
                  You May Also Admire
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs font-medium uppercase tracking-[0.18em] text-plum-noir underline underline-offset-4 hover:opacity-75"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
