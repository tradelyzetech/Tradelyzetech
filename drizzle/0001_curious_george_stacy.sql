CREATE INDEX "promo_codes_collection_id_idx" ON "promo_codes" USING btree ("collection_id");--> statement-breakpoint
CREATE INDEX "wishlists_product_id_idx" ON "wishlists" USING btree ("product_id");