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
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { collections, products } from "./catalog";
import type {
  ShippingAddress,
  OrderItemPriceSnapshot,
  OrderPricingBreakdown,
} from "./types";

export const promoCodes = pgTable(
  "promo_codes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    code: text("code").notNull().unique(),
    discountPercentage: numeric("discount_percentage", { precision: 5, scale: 2 }).notNull(),
    maxDiscountUsd: numeric("max_discount_usd", { precision: 12, scale: 2 }),
    minOrderUsd: numeric("min_order_usd", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    usageLimit: integer("usage_limit"),
    usageCount: integer("usage_count").notNull().default(0),
    collectionId: uuid("collection_id").references(() => collections.id, {
      onDelete: "set null",
    }),
    startDate: timestamp("start_date", { withTimezone: true }),
    endDate: timestamp("end_date", { withTimezone: true }),
    isActive: boolean("is_active").notNull().default(true),
    showInBanner: boolean("show_in_banner").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("promo_codes_active_banner_idx").on(table.isActive, table.showInBanner),
    index("promo_codes_collection_id_idx").on(table.collectionId),
    check(
      "promo_discount_pct_valid",
      sql`${table.discountPercentage} > 0 AND ${table.discountPercentage} <= 100`
    ),
    check("promo_usage_count_valid", sql`${table.usageCount} >= 0`),
  ]
);

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    orderNumber: text("order_number").notNull().unique(),
    idempotencyKey: text("idempotency_key").unique(),

    // Customer identity
    customerId: uuid("customer_id"),
    customerName: text("customer_name").notNull(),
    customerEmail: text("customer_email").notNull(),
    customerPhone: text("customer_phone").notNull(),
    shippingCountry: text("shipping_country", { enum: ["US", "CA"] })
      .notNull()
      .default("US"),

    // Currency & snapshot totals (in order currency: USD or CAD)
    currency: text("currency", { enum: ["USD", "CAD"] }).notNull().default("USD"),
    cadPerUsdRate: numeric("cad_per_usd_rate", { precision: 10, scale: 4 })
      .notNull()
      .default("1.0000"),
    goldRate999Usd: numeric("gold_rate_999_usd", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    preTaxSubtotal: numeric("pre_tax_subtotal", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    taxAmount: numeric("tax_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    shippingAmount: numeric("shipping_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    discountAmount: numeric("discount_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    totalAmount: numeric("total_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0"),
    promoCodeUsed: text("promo_code_used"),
    pricingBreakdown: jsonb("pricing_breakdown")
      .$type<OrderPricingBreakdown>()
      .notNull(),

    // Payments (Cashfree International / PayPal Business India)
    paymentProvider: text("payment_provider", { enum: ["cashfree", "paypal"] }).notNull(),
    paymentStatus: text("payment_status", {
      enum: ["pending", "paid", "failed", "refunded"],
    })
      .notNull()
      .default("pending"),
    providerOrderId: text("provider_order_id"),
    providerPaymentId: text("provider_payment_id"),
    paidAt: timestamp("paid_at", { withTimezone: true }),

    // Fulfillment
    status: text("status", {
      enum: ["pending", "confirmed", "crafting", "shipped", "delivered", "cancelled"],
    })
      .notNull()
      .default("pending"),
    shippingAddress: jsonb("shipping_address").$type<ShippingAddress>().notNull(),
    trackingNumber: text("tracking_number"),
    courierPartner: text("courier_partner"),
    estimatedDeliveryDate: timestamp("estimated_delivery_date", {
      withTimezone: true,
    }),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("orders_customer_id_idx").on(table.customerId),
    index("orders_customer_email_idx").on(table.customerEmail),
    index("orders_status_idx").on(table.status),
    index("orders_payment_status_idx").on(table.paymentStatus),
    index("orders_provider_order_idx").on(table.providerOrderId),
    index("orders_created_at_idx").on(table.createdAt),
  ]
);

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid("product_id").references(() => products.id, {
      onDelete: "set null",
    }),
    productName: text("product_name").notNull(),
    productSlug: text("product_slug").notNull(),
    sku: text("sku"),
    imageUrl: text("image_url"),
    quantity: integer("quantity").notNull().default(1),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    lineTotal: numeric("line_total", { precision: 12, scale: 2 }).notNull(),
    selectedSize: text("selected_size"),
    selectedColour: text("selected_colour"),
    selectedKarat: text("selected_karat"),
    selectedShape: text("selected_shape"),
    selectedDiamondWeight: text("selected_diamond_weight"),
    engravingText: text("engraving_text"),
    engravingFont: text("engraving_font"),
    priceSnapshot: jsonb("price_snapshot").$type<OrderItemPriceSnapshot>(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("order_items_order_id_idx").on(table.orderId),
    index("order_items_product_id_idx").on(table.productId),
    check("order_items_qty_positive", sql`${table.quantity} >= 1`),
  ]
);

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    userId: uuid("user_id"),
    userName: text("user_name").notNull(),
    rating: integer("rating").notNull(),
    reviewText: text("review_text"),
    isVerifiedPurchase: boolean("is_verified_purchase").notNull().default(false),
    isApproved: boolean("is_approved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("reviews_product_approved_idx").on(table.productId, table.isApproved),
    index("reviews_user_id_idx").on(table.userId),
    check("reviews_rating_range", sql`${table.rating} >= 1 AND ${table.rating} <= 5`),
  ]
);

export const cartItems = pgTable(
  "cart_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    customerId: uuid("customer_id").notNull(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    quantity: integer("quantity").notNull().default(1),
    selectedSize: text("selected_size"),
    selectedColour: text("selected_colour"),
    selectedKarat: text("selected_karat"),
    selectedShape: text("selected_shape"),
    selectedDiamondWeight: text("selected_diamond_weight"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("cart_items_customer_id_idx").on(table.customerId),
    index("cart_items_product_id_idx").on(table.productId),
    check("cart_items_qty_positive", sql`${table.quantity} >= 1`),
  ]
);

export const wishlists = pgTable(
  "wishlists",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    customerId: uuid("customer_id").notNull(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("wishlists_customer_product_uidx").on(
      table.customerId,
      table.productId
    ),
    index("wishlists_customer_id_idx").on(table.customerId),
    index("wishlists_product_id_idx").on(table.productId),
  ]
);

export type PromoCode = typeof promoCodes.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type Review = typeof reviews.$inferSelect;
