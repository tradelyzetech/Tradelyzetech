import {
  pgTable,
  uuid,
  text,
  numeric,
  integer,
  boolean,
  jsonb,
  timestamp,
  index,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import type {
  ColourVariant,
  SizeWeightVariant,
  DiamondPriceMatrixRow,
} from "./types";

export const collections = pgTable(
  "collections",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    coverImageUrl: text("cover_image_url"),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    isActive: boolean("is_active").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("collections_active_sort_idx").on(table.isActive, table.sortOrder)]
);

export const settingStyles = pgTable(
  "setting_styles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    imageUrl: text("image_url"),
    isVisible: boolean("is_visible").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("setting_styles_visible_sort_idx").on(table.isVisible, table.sortOrder),
  ]
);

export const products = pgTable(
  "products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    sku: text("sku"),
    styleNumber: text("style_number"),
    description: text("description"),
    category: text("category").notNull(),
    settingStyle: text("setting_style"),
    collectionIds: jsonb("collection_ids").$type<string[]>().notNull().default([]),

    // SEO metadata
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),

    // Fallback / cached USD prices
    priceUsd: numeric("price_usd", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    comparePriceUsd: numeric("compare_price_usd", { precision: 12, scale: 2 }),

    // Full dynamic pricing inputs (USD basis — converted live to CAD)
    metalType: text("metal_type").default("Gold"),
    karat: text("karat").default("14K"),
    weightGrams: numeric("weight_grams", { precision: 10, scale: 3 })
      .notNull()
      .default("0"),
    netGoldWeight: numeric("net_gold_weight", { precision: 10, scale: 3 })
      .notNull()
      .default("0"),
    otherDiamondWeight: numeric("other_diamond_weight", { precision: 10, scale: 3 })
      .notNull()
      .default("0"),
    diamondNetAmount: numeric("diamond_net_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    makingNetAmount: numeric("making_net_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    otherNetAmount: numeric("other_net_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    taxPercentage: numeric("tax_percentage", { precision: 5, scale: 2 })
      .notNull()
      .default("0"),

    // Options & variant matrices
    stoneType: text("stone_type").default("Lab-Grown Diamond"),
    sizeOptions: jsonb("size_options").$type<string[]>().notNull().default([]),
    colourOptions: jsonb("colour_options").$type<string[]>().notNull().default([]),
    availableKarats: jsonb("available_karats").$type<string[]>().notNull().default([]),
    colourVariants: jsonb("colour_variants")
      .$type<ColourVariant[]>()
      .notNull()
      .default([]),
    diamondWeightVariants: jsonb("diamond_weight_variants")
      .$type<string[]>()
      .notNull()
      .default([]),
    sizeWeightVariants: jsonb("size_weight_variants")
      .$type<SizeWeightVariant[]>()
      .notNull()
      .default([]),
    diamondPriceMatrix: jsonb("diamond_price_matrix")
      .$type<DiamondPriceMatrixRow[]>()
      .notNull()
      .default([]),

    // ImageKit media
    images: jsonb("images").$type<string[]>().notNull().default([]),
    videoUrl: text("video_url"),

    // Inventory & merchandising
    stockQuantity: integer("stock_quantity").notNull().default(0),
    isFeatured: boolean("is_featured").notNull().default(false),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("products_category_active_idx").on(table.category, table.isActive),
    index("products_featured_active_idx").on(table.isFeatured, table.isActive),
    index("products_setting_style_idx").on(table.settingStyle),
    index("products_sku_idx").on(table.sku),
    index("products_created_at_idx").on(table.createdAt),
    check("products_stock_non_negative", sql`${table.stockQuantity} >= 0`),
    check("products_tax_valid", sql`${table.taxPercentage} >= 0 AND ${table.taxPercentage} <= 100`),
  ]
);

export type Collection = typeof collections.$inferSelect;
export type SettingStyle = typeof settingStyles.$inferSelect;
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
