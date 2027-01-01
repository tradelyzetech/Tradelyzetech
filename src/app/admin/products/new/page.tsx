import { eq } from "drizzle-orm";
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
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Catalog
        </p>
        <h1 className="mt-1 font-serif text-4xl font-light text-ink">
          Add New Product
        </h1>
      </div>
      <ProductForm
        mode="create"
        pricingConfig={pricing}
        initialValues={{ taxPercentage: String(pricing.defaultTaxPct) }}
      />
    </div>
  );
}
