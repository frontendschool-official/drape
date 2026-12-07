import { integer, jsonb, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";
import type { ShippingAddress } from "../validation";

// Users live in Supabase Auth (auth.users); orders reference their id.

export const products = pgTable("products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  /** Cents (USD) */
  price: integer("price").notNull(),
  category: text("category").notNull(),
  image: text("image").notNull(),
  description: text("description").notNull().default(""),
  stock: integer("stock").notNull().default(0),
});

export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull(),
  status: text("status").notNull().default("pending"),
  /** Cents, computed on the server from DB prices, shipping included */
  total: integer("total").notNull(),
  shippingMethod: text("shipping_method").notNull().default("standard"),
  shippingFee: integer("shipping_fee").notNull().default(0),
  shippingAddress: jsonb("shipping_address").$type<ShippingAddress>(),
  stripeSessionId: text("stripe_session_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orderItems = pgTable(
  "order_items",
  {
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: text("product_id")
      .notNull()
      .references(() => products.id),
    size: text("size").notNull().default(""),
    /** Price at the moment of purchase, so old orders stay correct */
    price: integer("price").notNull(),
    qty: integer("qty").notNull(),
  },
  (t) => [primaryKey({ columns: [t.orderId, t.productId, t.size] })],
);

export type ProductRow = typeof products.$inferSelect;
export type OrderRow = typeof orders.$inferSelect;
