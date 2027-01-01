-- =====================================================================
-- TradeLyze — Hardened Supabase RLS Policies
-- Zero exposed SECURITY DEFINER RPCs, initPlan-safe auth expressions,
-- and one permissive policy per (role, action).
-- =====================================================================

CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM public;
GRANT USAGE ON SCHEMA private TO anon, authenticated;

CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE lower(email) = (SELECT lower(coalesce(auth.jwt() ->> 'email', '')))
  );
$$;

REVOKE ALL ON FUNCTION private.is_admin() FROM public;
GRANT EXECUTE ON FUNCTION private.is_admin() TO anon, authenticated;

-- Remove old public RPC function if it exists
DROP FUNCTION IF EXISTS public.is_admin() CASCADE;

-- Ensure RLS is enabled on every public table
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.setting_styles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- ADMIN USERS (self-read only; owner/server writes via Drizzle/secret key)
DROP POLICY IF EXISTS "admin_users_self_read" ON public.admin_users;
CREATE POLICY "admin_users_self_read" ON public.admin_users
  FOR SELECT TO authenticated
  USING (lower(email) = (SELECT lower(coalesce(auth.jwt() ->> 'email', ''))));

-- COLLECTIONS
DROP POLICY IF EXISTS "collections_public_read" ON public.collections;
DROP POLICY IF EXISTS "collections_admin_all" ON public.collections;
CREATE POLICY "collections_public_read" ON public.collections
  FOR SELECT TO public
  USING (is_active = true OR (SELECT private.is_admin()));
CREATE POLICY "collections_admin_insert" ON public.collections
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "collections_admin_update" ON public.collections
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "collections_admin_delete" ON public.collections
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- SETTING STYLES
DROP POLICY IF EXISTS "setting_styles_public_read" ON public.setting_styles;
DROP POLICY IF EXISTS "setting_styles_admin_all" ON public.setting_styles;
CREATE POLICY "setting_styles_public_read" ON public.setting_styles
  FOR SELECT TO public
  USING (is_visible = true OR (SELECT private.is_admin()));
CREATE POLICY "setting_styles_admin_insert" ON public.setting_styles
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "setting_styles_admin_update" ON public.setting_styles
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "setting_styles_admin_delete" ON public.setting_styles
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- PRODUCTS
DROP POLICY IF EXISTS "products_public_read" ON public.products;
DROP POLICY IF EXISTS "products_admin_all" ON public.products;
CREATE POLICY "products_public_read" ON public.products
  FOR SELECT TO public
  USING (is_active = true OR (SELECT private.is_admin()));
CREATE POLICY "products_admin_insert" ON public.products
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "products_admin_update" ON public.products
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "products_admin_delete" ON public.products
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- PRICING CONFIG
DROP POLICY IF EXISTS "pricing_config_public_read" ON public.pricing_config;
DROP POLICY IF EXISTS "pricing_config_admin_all" ON public.pricing_config;
CREATE POLICY "pricing_config_public_read" ON public.pricing_config
  FOR SELECT TO public
  USING (true);
CREATE POLICY "pricing_config_admin_insert" ON public.pricing_config
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "pricing_config_admin_update" ON public.pricing_config
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "pricing_config_admin_delete" ON public.pricing_config
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- HOMEPAGE SETTINGS
DROP POLICY IF EXISTS "homepage_settings_public_read" ON public.homepage_settings;
DROP POLICY IF EXISTS "homepage_settings_admin_all" ON public.homepage_settings;
CREATE POLICY "homepage_settings_public_read" ON public.homepage_settings
  FOR SELECT TO public
  USING (true);
CREATE POLICY "homepage_settings_admin_insert" ON public.homepage_settings
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "homepage_settings_admin_update" ON public.homepage_settings
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "homepage_settings_admin_delete" ON public.homepage_settings
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- PROMO CODES
DROP POLICY IF EXISTS "promo_codes_public_banner_read" ON public.promo_codes;
DROP POLICY IF EXISTS "promo_codes_admin_all" ON public.promo_codes;
CREATE POLICY "promo_codes_public_banner_read" ON public.promo_codes
  FOR SELECT TO public
  USING ((is_active = true AND show_in_banner = true) OR (SELECT private.is_admin()));
CREATE POLICY "promo_codes_admin_insert" ON public.promo_codes
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "promo_codes_admin_update" ON public.promo_codes
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "promo_codes_admin_delete" ON public.promo_codes
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- ORDERS
DROP POLICY IF EXISTS "orders_owner_read" ON public.orders;
DROP POLICY IF EXISTS "orders_admin_all" ON public.orders;
CREATE POLICY "orders_owner_read" ON public.orders
  FOR SELECT TO authenticated
  USING (
    customer_id = (SELECT auth.uid())
    OR lower(customer_email) = (SELECT lower(coalesce(auth.jwt() ->> 'email', '')))
    OR (SELECT private.is_admin())
  );
CREATE POLICY "orders_admin_insert" ON public.orders
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "orders_admin_update" ON public.orders
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "orders_admin_delete" ON public.orders
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- ORDER ITEMS
DROP POLICY IF EXISTS "order_items_owner_read" ON public.order_items;
DROP POLICY IF EXISTS "order_items_admin_all" ON public.order_items;
CREATE POLICY "order_items_owner_read" ON public.order_items
  FOR SELECT TO authenticated
  USING (
    (SELECT private.is_admin())
    OR EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_items.order_id
        AND (
          o.customer_id = (SELECT auth.uid())
          OR lower(o.customer_email) = (SELECT lower(coalesce(auth.jwt() ->> 'email', '')))
        )
    )
  );
CREATE POLICY "order_items_admin_insert" ON public.order_items
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "order_items_admin_update" ON public.order_items
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "order_items_admin_delete" ON public.order_items
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- REVIEWS
DROP POLICY IF EXISTS "reviews_public_read_approved" ON public.reviews;
DROP POLICY IF EXISTS "reviews_authenticated_insert" ON public.reviews;
DROP POLICY IF EXISTS "reviews_admin_all" ON public.reviews;
CREATE POLICY "reviews_public_read_approved" ON public.reviews
  FOR SELECT TO public
  USING (is_approved = true OR (SELECT private.is_admin()));
CREATE POLICY "reviews_insert" ON public.reviews
  FOR INSERT TO authenticated
  WITH CHECK ((user_id = (SELECT auth.uid()) AND is_approved = false) OR (SELECT private.is_admin()));
CREATE POLICY "reviews_admin_update" ON public.reviews
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "reviews_admin_delete" ON public.reviews
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- CART ITEMS
DROP POLICY IF EXISTS "cart_items_owner_all" ON public.cart_items;
CREATE POLICY "cart_items_owner_all" ON public.cart_items
  FOR ALL TO authenticated
  USING (customer_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (customer_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- WISHLISTS
DROP POLICY IF EXISTS "wishlists_owner_all" ON public.wishlists;
CREATE POLICY "wishlists_owner_all" ON public.wishlists
  FOR ALL TO authenticated
  USING (customer_id = (SELECT auth.uid()) OR (SELECT private.is_admin()))
  WITH CHECK (customer_id = (SELECT auth.uid()) OR (SELECT private.is_admin()));

-- CUSTOM ORDERS
DROP POLICY IF EXISTS "custom_orders_public_insert" ON public.custom_orders;
DROP POLICY IF EXISTS "custom_orders_admin_all" ON public.custom_orders;
CREATE POLICY "custom_orders_admin_read" ON public.custom_orders
  FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()));
CREATE POLICY "custom_orders_insert" ON public.custom_orders
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new' OR (SELECT private.is_admin()));
CREATE POLICY "custom_orders_admin_update" ON public.custom_orders
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "custom_orders_admin_delete" ON public.custom_orders
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- CONTACT MESSAGES
DROP POLICY IF EXISTS "contact_messages_public_insert" ON public.contact_messages;
DROP POLICY IF EXISTS "contact_messages_admin_all" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_read" ON public.contact_messages
  FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()));
CREATE POLICY "contact_messages_insert" ON public.contact_messages
  FOR INSERT TO anon, authenticated
  WITH CHECK (is_read = false OR (SELECT private.is_admin()));
CREATE POLICY "contact_messages_admin_update" ON public.contact_messages
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "contact_messages_admin_delete" ON public.contact_messages
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));

-- NEWSLETTER SUBSCRIBERS
DROP POLICY IF EXISTS "newsletter_public_insert" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "newsletter_admin_all" ON public.newsletter_subscribers;
CREATE POLICY "newsletter_admin_read" ON public.newsletter_subscribers
  FOR SELECT TO authenticated
  USING ((SELECT private.is_admin()));
CREATE POLICY "newsletter_insert" ON public.newsletter_subscribers
  FOR INSERT TO anon, authenticated
  WITH CHECK (is_active = true OR (SELECT private.is_admin()));
CREATE POLICY "newsletter_admin_update" ON public.newsletter_subscribers
  FOR UPDATE TO authenticated
  USING ((SELECT private.is_admin()))
  WITH CHECK ((SELECT private.is_admin()));
CREATE POLICY "newsletter_admin_delete" ON public.newsletter_subscribers
  FOR DELETE TO authenticated
  USING ((SELECT private.is_admin()));
