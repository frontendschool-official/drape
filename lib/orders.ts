import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { getDb } from "./db";
import { orderItems, orders, products } from "./db/schema";
import type { PricedLine } from "./pricing";
import type { ShippingMethod } from "./shipping";
import type { ShippingAddress } from "./validation";

export interface OrderShipping {
  method: ShippingMethod;
  fee: number;
  address: ShippingAddress;
}

/** total = items + shipping fee, in cents, computed on the server */
export async function createPendingOrder(
  userId: string,
  lines: PricedLine[],
  total: number,
  shipping: OrderShipping,
) {
  const db = getDb();
  if (!db) throw new Error("Database not configured");
  return db.transaction(async (tx) => {
    const [order] = await tx
      .insert(orders)
      .values({
        userId,
        total,
        status: "pending",
        shippingMethod: shipping.method,
        shippingFee: shipping.fee,
        shippingAddress: shipping.address,
      })
      .returning();
    await tx.insert(orderItems).values(
      lines.map((l) => ({
        orderId: order.id,
        productId: l.productId,
        size: l.size,
        price: l.price,
        qty: l.qty,
      })),
    );
    return order;
  });
}

export async function attachStripeSession(orderId: string, sessionId: string) {
  const db = getDb();
  if (!db) throw new Error("Database not configured");
  await db.update(orders).set({ stripeSessionId: sessionId }).where(eq(orders.id, orderId));
}

/** Called ONLY from the signed Stripe webhook. Idempotent: paying twice changes nothing. */
export async function markOrderPaid(orderId: string, sessionId: string) {
  const db = getDb();
  if (!db) throw new Error("Database not configured");
  await db
    .update(orders)
    .set({ status: "paid" })
    .where(and(eq(orders.id, orderId), eq(orders.stripeSessionId, sessionId)));
}

/** Orders for one user. userId must come from the session, never from the request. */
export async function listOrdersForUser(userId: string) {
  const db = getDb();
  if (!db) return [];
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

export async function getOrderForUser(orderId: string, userId: string) {
  const db = getDb();
  if (!db) return undefined;
  const [order] = await db
    .select()
    .from(orders)
    .where(and(eq(orders.id, orderId), eq(orders.userId, userId)))
    .limit(1);
  return order;
}

/** Lines of one order with product name and photo, for the Order Placed page. */
export async function getOrderLines(orderId: string) {
  const db = getDb();
  if (!db) return [];
  return db
    .select({
      productId: orderItems.productId,
      size: orderItems.size,
      price: orderItems.price,
      qty: orderItems.qty,
      name: products.name,
      image: products.image,
    })
    .from(orderItems)
    .innerJoin(products, eq(products.id, orderItems.productId))
    .where(eq(orderItems.orderId, orderId));
}
