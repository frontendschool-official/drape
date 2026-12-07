-- Rebuild to match the real Figma kit: product photos and descriptions, prices in
-- US cents, sizes on order lines, shipping method, fee and address on orders.
-- Development data only: existing rows were priced in rupees, so start fresh.
DELETE FROM "order_items";--> statement-breakpoint
DELETE FROM "orders";--> statement-breakpoint
DELETE FROM "products";--> statement-breakpoint
ALTER TABLE "products" RENAME COLUMN "color" TO "image";--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "description" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_method" text DEFAULT 'standard' NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_fee" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "orders" ADD COLUMN "shipping_address" jsonb;--> statement-breakpoint
ALTER TABLE "order_items" ADD COLUMN "size" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "order_items" DROP CONSTRAINT "order_items_order_id_product_id_pk";--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_product_id_size_pk" PRIMARY KEY("order_id","product_id","size");
