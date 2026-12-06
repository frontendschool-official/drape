-- Chapter 15: found by the security agent: tables had no row level security,
-- so a logged-in user could read other people's orders through Supabase's data API.

ALTER TABLE "orders" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "own orders only" ON "orders"
  FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id);--> statement-breakpoint

ALTER TABLE "order_items" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "own order items only" ON "order_items"
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM orders o WHERE o.id = order_items.order_id AND o.user_id = (SELECT auth.uid())
  ));--> statement-breakpoint

-- Products are public to read; nobody writes through the data API.
ALTER TABLE "products" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "products are public" ON "products"
  FOR SELECT TO anon, authenticated
  USING (true);
