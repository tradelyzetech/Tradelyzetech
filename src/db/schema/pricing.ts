import { pgTable, integer, numeric, text, timestamp } from "drizzle-orm/pg-core";

export const pricingConfig = pgTable("pricing_config", {
  id: integer("id").primaryKey().default(1),
  /** 24K (999) gold reference rate in USD per gram. */
  rate999Usd: numeric("rate_999_usd", { precision: 12, scale: 2 })
    .notNull()
    .default("95.00"),
  /** Exchange rate: 1 USD = cadPerUsd CAD. */
  cadPerUsd: numeric("cad_per_usd", { precision: 10, scale: 4 })
    .notNull()
    .default("1.3800"),
  /** Default tax % applied if a product does not override it. */
  defaultTaxPct: numeric("default_tax_pct", { precision: 5, scale: 2 })
    .notNull()
    .default("0.00"),
  /** Free insured shipping threshold in USD. */
  freeShippingThresholdUsd: numeric("free_shipping_threshold_usd", {
    precision: 12,
    scale: 2,
  })
    .notNull()
    .default("500.00"),
  usShippingFeeUsd: numeric("us_shipping_fee_usd", { precision: 12, scale: 2 })
    .notNull()
    .default("0.00"),
  caShippingFeeUsd: numeric("ca_shipping_fee_usd", { precision: 12, scale: 2 })
    .notNull()
    .default("25.00"),
  updatedBy: text("updated_by"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type PricingConfig = typeof pricingConfig.$inferSelect;
