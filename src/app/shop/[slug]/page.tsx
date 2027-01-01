import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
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
      images: product.images[0]
        ? [{ url: product.images[0], alt: product.name }]
        : [],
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
  const targetCat = product.category.toLowerCase().trim();
  const sameCategory = allProducts.filter(
    (p) => p.id !== product.id && p.category.toLowerCase().trim() === targetCat
  );
  const others = allProducts.filter(
    (p) => p.id !== product.id && p.category.toLowerCase().trim() !== targetCat
  );
  const related = [...sameCategory, ...others].slice(0, 4);

  // Valid Schema.org Product JSON-LD for Google Rich Results (synced with Step 1 default variant)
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
    <div className="min-h-screen flex flex-col bg-pure-white text-ink overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ProductConfigurator
        product={product}
        pricingConfig={pricingConfig}
        reviewCount={reviewData.count}
        reviewAverage={reviewData.average}
      />

      {/* Full-Width Related Pieces ("Complete the Look") */}
      {related.length > 0 && (
        <section className="w-full bg-pure-white py-14 md:py-20 px-4 sm:px-6 lg:px-8">
          <div className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border-pearl mb-8">
              <div>
                <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-plum-noir mb-2">
                  <span className="w-5 h-[1px] bg-plum-noir" aria-hidden="true" />
                  Curated Pairings
                </span>
                <h2 className="font-cormorant text-[34px] sm:text-[42px] text-ink font-normal leading-tight">
                  Complete the Look
                </h2>
              </div>

              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-ink hover:text-plum-noir border-b border-ink pb-1 self-start sm:self-auto transition-colors"
              >
                Explore Full Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      <ProductReviews
        reviews={reviewData.reviews}
        count={reviewData.count}
        average={reviewData.average}
        productSlug={product.slug}
      />
    </div>
  );
}
