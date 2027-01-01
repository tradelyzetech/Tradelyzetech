import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Plus, Pencil } from "lucide-react";
import { getDb } from "@/db";
import { pricingConfig, products } from "@/db/schema";
import {
  DEFAULT_PRICING_CONFIG,
  calculateDynamicPrice,
  getDefaultProductVariant,
} from "@/lib/pricing";
import { convertFromUsd, formatMoney } from "@/config/currency";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const db = getDb();
  const [rows, cfgRows] = await Promise.all([
    db.select().from(products).orderBy(desc(products.createdAt)),
    db.select().from(pricingConfig).where(eq(pricingConfig.id, 1)).limit(1),
  ]);
  const cfg = cfgRows[0];
  const rate999Usd = Number(cfg?.rate999Usd) || DEFAULT_PRICING_CONFIG.rate999Usd;
  const cadPerUsd = Number(cfg?.cadPerUsd) || DEFAULT_PRICING_CONFIG.cadPerUsd;
  const defaultTaxPct = Number(cfg?.defaultTaxPct) || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-pearl pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
            Catalog Management · Live 24K Rate {formatMoney(rate999Usd, "USD")}/g
          </p>
          <h1 className="mt-1 font-serif text-4xl font-light text-ink">
            Products ({rows.length})
          </h1>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-plum-noir px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-pure-white hover:bg-velvet-noir"
        >
          <Plus className="h-4 w-4" />
          New Product
        </Link>
      </div>

      <div className="overflow-x-auto border border-border-pearl">
        <table className="w-full text-left text-sm">
          <thead className="bg-pearl text-[11px] uppercase tracking-[0.16em] text-muted">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Live Price (USD / CAD)</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-pearl">
            {rows.map((p) => {
              const defaultVariant = getDefaultProductVariant({
                karat: p.karat,
                availableKarats: p.availableKarats,
                sizeOptions: p.sizeOptions,
                diamondWeightVariants: p.diamondWeightVariants,
                diamondPriceMatrix: p.diamondPriceMatrix,
              });
              const dyn = calculateDynamicPrice(
                {
                  priceUsd: Number(p.priceUsd) || 0,
                  comparePriceUsd: p.comparePriceUsd ? Number(p.comparePriceUsd) : null,
                  karat: p.karat,
                  netGoldWeight: Number(p.netGoldWeight) || 0,
                  diamondNetAmount: Number(p.diamondNetAmount) || 0,
                  makingNetAmount: Number(p.makingNetAmount) || 0,
                  otherNetAmount: Number(p.otherNetAmount) || 0,
                  taxPercentage: Number(p.taxPercentage) || 0,
                  sizeWeightVariants: p.sizeWeightVariants,
                  diamondPriceMatrix: p.diamondPriceMatrix,
                },
                { rate999Usd, defaultTaxPct },
                defaultVariant
              );
              return (
                <tr key={p.id} className="hover:bg-pearl/50">
                  <td className="px-4 py-3 font-medium text-ink">{p.name}</td>
                  <td className="px-4 py-3 text-xs text-muted">{p.sku || "—"}</td>
                  <td className="px-4 py-3 text-muted">{p.category}</td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-plum-noir">
                      {formatMoney(dyn.priceUsd, "USD")}
                    </div>
                    <div className="text-[11px] text-muted">
                      {formatMoney(convertFromUsd(dyn.priceUsd, "CAD", cadPerUsd), "CAD")} ·{" "}
                      {dyn.hasLivePrice ? "Live" : "Manual"}
                    </div>
                  </td>
                  <td className="px-4 py-3">{p.stockQuantity}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
                        p.isActive
                          ? "bg-plum-noir text-pure-white"
                          : "bg-pearl text-muted border border-border-pearl"
                      }`}
                    >
                      {p.isActive ? "Active" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/products/edit/${p.id}`}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-plum-noir hover:underline"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
