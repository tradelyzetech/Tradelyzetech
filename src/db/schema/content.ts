import {
  pgTable,
  integer,
  uuid,
  text,
  boolean,
  jsonb,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import type { HomepageHeroConfig } from "./types";

export const homepageSettings = pgTable("homepage_settings", {
  id: integer("id").primaryKey().default(1),
  announcementText: text("announcement_text")
    .notNull()
    .default("Complimentary insured delivery on US & Canada orders over $500"),
  announcementEnabled: boolean("announcement_enabled").notNull().default(true),
  heroConfig: jsonb("hero_config").$type<HomepageHeroConfig>().notNull().default({}),
  visibleSettingStyles: jsonb("visible_setting_styles")
    .$type<string[]>()
    .notNull()
    .default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const customOrders = pgTable(
  "custom_orders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    customerName: text("customer_name").notNull(),
    customerEmail: text("customer_email").notNull(),
    customerPhone: text("customer_phone"),
    country: text("country", { enum: ["US", "CA"] }).notNull().default("US"),
    jewelryType: text("jewelry_type").notNull(),
    budgetRange: text("budget_range"),
    preferredMetal: text("preferred_metal"),
    diamondShape: text("diamond_shape"),
    notes: text("notes"),
    referenceImageUrls: jsonb("reference_image_urls")
      .$type<string[]>()
      .notNull()
      .default([]),
    status: text("status", {
      enum: ["new", "reviewing", "quoted", "confirmed", "closed"],
    })
      .notNull()
      .default("new"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("custom_orders_status_created_idx").on(table.status, table.createdAt),
  ]
);

export const contactMessages = pgTable(
  "contact_messages",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    subject: text("subject"),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("contact_messages_read_created_idx").on(table.isRead, table.createdAt),
  ]
);

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  country: text("country", { enum: ["US", "CA"] }).default("US"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
