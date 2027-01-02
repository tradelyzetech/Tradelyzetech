import Link from "next/link";
import { eq } from "drizzle-orm";
import { ArrowLeft } from "lucide-react";
import { getDb } from "@/db";
import { pricingConfig } from "@/db/schema";
import { DEFAULT_PRICING_CONFIG } from "@/lib/pricing";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function AdminNewProductPage() {
  const db = getDb();
  const [cfg] = await db
    .select()
    .from(pricingConfig)
    .where(eq(pricingConfig.id, 1))
    .limit(1);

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
          Add New Product
        </h1>
        <p className="mt-1 text-[13px] font-light text-muted">
          Create a new lab-grown diamond piece with live karat and matrix pricing.
        </p>
      </div>
      <div className="rounded-lg border border-border-pearl bg-pure-white p-5 shadow-sm sm:p-8">
        <ProductForm
          mode="create"
          pricingConfig={pricing}
          initialValues={{ taxPercentage: String(pricing.defaultTaxPct) }}
        />
      </div>
    </div>
  );
}
