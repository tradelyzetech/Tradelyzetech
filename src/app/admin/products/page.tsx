import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Plus, Edit3 } from "lucide-react";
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
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-pearl pb-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-[32px] font-normal uppercase tracking-wide text-ink sm:text-[36px]">
            Products
          </h1>
          <p className="mt-1 text-[13px] font-light text-muted">
            Manage inventory, dynamic pricing, and visibility · Live 24K Rate{" "}
            <span className="font-medium text-plum-noir">
              {formatMoney(rate999Usd, "USD")}/g
            </span>
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded bg-plum-noir px-5 py-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow-md transition-all duration-300 hover:bg-velvet-noir hover:shadow-lg"
        >
          <Plus className="h-3.5 w-3.5" />
          Add New Product
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-border-pearl bg-pure-white shadow-sm">
        {rows.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border-pearl bg-pearl/50">
                  <th className="p-4 pl-5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Image
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Name
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    SKU
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Category
                  </th>
                  <th className="p-4 text-right text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Live Price (USD / CAD)
                  </th>
                  <th className="p-4 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Stock
                  </th>
                  <th className="p-4 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Status
                  </th>
                  <th className="p-4 pr-5 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-pearl text-[13px] text-ink">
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
                      comparePriceUsd: p.comparePriceUsd
                        ? Number(p.comparePriceUsd)
                        : null,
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
                  const imageSrc =
                    Array.isArray(p.images) && p.images.length > 0
                      ? p.images[0]
                      : "";

                  return (
                    <tr
                      key={p.id}
                      className="transition-colors hover:bg-pearl/35"
                    >
                      <td className="p-4 pl-5">
                        <div className="relative h-[50px] w-[50px] overflow-hidden rounded-md border border-border-pearl bg-pearl">
                          {imageSrc ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={imageSrc}
                              alt={p.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-[10px] font-medium text-muted">
                              No Img
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="max-w-[240px] p-4 font-medium">
                        <div className="truncate" title={p.name}>
                          {p.name}
                        </div>
                        <div className="mt-0.5 max-w-[210px] truncate font-mono text-[11px] font-normal text-muted">
                          /{p.slug}
                        </div>
                      </td>
                      <td className="whitespace-nowrap p-4 font-mono text-[12px] text-ink">
                        {p.sku || "—"}
                      </td>
                      <td className="p-4 text-[11px] font-semibold uppercase tracking-wider text-muted">
                        {p.category}
                      </td>
                      <td className="p-4 text-right">
                        <div className="text-[14px] font-semibold text-plum-noir">
                          {formatMoney(dyn.priceUsd, "USD")}
                        </div>
                        <div className="mt-0.5 text-[11px] text-muted">
                          {formatMoney(
                            convertFromUsd(dyn.priceUsd, "CAD", cadPerUsd),
                            "CAD"
                          )}{" "}
                          · {dyn.hasLivePrice ? "Live" : "Manual"}
                        </div>
                      </td>
                      <td className="p-4 text-center font-mono text-[13px]">
                        <div className="flex items-center justify-center gap-2">
                          <span>{p.stockQuantity}</span>
                          {p.stockQuantity === 0 ? (
                            <span className="whitespace-nowrap rounded-full bg-velvet-noir px-2 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[1px] text-pure-white">
                              Out
                            </span>
                          ) : p.stockQuantity <= 5 ? (
                            <span className="whitespace-nowrap rounded-full border border-plum-noir/30 bg-pearl px-2 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[1px] text-plum-noir">
                              Low
                            </span>
                          ) : null}
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                            p.isActive
                              ? "bg-plum-noir text-pure-white"
                              : "border border-border-pearl bg-pearl text-muted"
                          }`}
                        >
                          {p.isActive ? "Active" : "Draft"}
                        </span>
                      </td>
                      <td className="p-4 pr-5 text-center">
                        <Link
                          href={`/admin/products/edit/${p.id}`}
                          className="inline-flex items-center gap-1.5 rounded p-2 text-[11px] font-semibold uppercase tracking-wider text-plum-noir transition-colors hover:bg-pearl"
                          title="Edit Product"
                        >
                          <Edit3 className="h-4 w-4 stroke-[1.5]" />
                          Edit
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
            <h3 className="mb-2 font-serif text-[24px] font-normal uppercase text-ink">
              No Products Found
            </h3>
            <p className="mb-6 max-w-[340px] text-[14px] font-light text-muted">
              Your store currently does not have any items in inventory. Click
              below to add your first piece.
            </p>
            <Link
              href="/admin/products/new"
              className="rounded bg-plum-noir px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[1.5px] text-pure-white shadow transition-colors hover:bg-velvet-noir"
            >
              Add First Product
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
