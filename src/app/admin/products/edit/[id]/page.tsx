import Link from "next/link";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDb } from "@/db";
import { pricingConfig, products } from "@/db/schema";
import { DEFAULT_PRICING_CONFIG } from "@/lib/pricing";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = getDb();
  const [[product], [cfg]] = await Promise.all([
    db.select().from(products).where(eq(products.id, id)).limit(1),
    db.select().from(pricingConfig).where(eq(pricingConfig.id, 1)).limit(1),
  ]);

  if (!product) notFound();

  const pricing = {
    rate999Usd: Number(cfg?.rate999Usd) || DEFAULT_PRICING_CONFIG.rate999Usd,
    cadPerUsd: Number(cfg?.cadPerUsd) || DEFAULT_PRICING_CONFIG.cadPerUsd,
    defaultTaxPct: Number(cfg?.defaultTaxPct) || 0,
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border-pearl pb-5">
        <Link
          href="/admin/products"
          className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[1.4px] text-muted transition-colors hover:text-plum-noir"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Products
        </Link>
        <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
          {product.name}
        </h1>
        <p className="mt-1 font-mono text-[12px] text-muted">
          /{product.slug} {product.sku ? `· ${product.sku}` : ""}
        </p>
      </div>
      <div className="rounded-lg border border-border-pearl bg-pure-white p-5 shadow-sm sm:p-8">
        <ProductForm
          mode="edit"
          pricingConfig={pricing}
          initialValues={{
            id: product.id,
            name: product.name,
            slug: product.slug,
            sku: product.sku || "",
            category: product.category,
            settingStyle: product.settingStyle || "",
            description: product.description || "",
            seoTitle: product.seoTitle || "",
            seoDescription: product.seoDescription || "",
            priceUsd: String(product.priceUsd),
            comparePriceUsd: product.comparePriceUsd
              ? String(product.comparePriceUsd)
              : "",
            karat: product.karat || "14K",
            weightGrams: String(product.weightGrams),
            netGoldWeight: String(product.netGoldWeight),
            diamondNetAmount: String(product.diamondNetAmount),
            makingNetAmount: String(product.makingNetAmount),
            otherNetAmount: String(product.otherNetAmount),
            taxPercentage: String(product.taxPercentage),
            sizeOptionsCsv: product.sizeOptions.join(", "),
            colourOptionsCsv: product.colourOptions.join(", "),
            availableKaratsCsv: product.availableKarats.join(", "),
            diamondWeightVariantsCsv: product.diamondWeightVariants.join(", "),
            sizeWeightVariants: product.sizeWeightVariants || [],
            diamondPriceMatrix: product.diamondPriceMatrix || [],
            images: product.images,
            videoUrl: product.videoUrl || "",
            stockQuantity: String(product.stockQuantity),
            isFeatured: product.isFeatured,
            isActive: product.isActive,
          }}
        />
      </div>
    </div>
  );
}
