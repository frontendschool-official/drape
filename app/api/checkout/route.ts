import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { checkoutSchema } from "@/lib/validation";
import { priceCart } from "@/lib/pricing";
import { findProduct } from "@/lib/catalog";
import { getUser } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";
import { attachStripeSession, createPendingOrder } from "@/lib/orders";

export async function POST(req: Request) {
  // 1. Protected route: session first
  const user = await getUser();
  if (!user) return apiError("UNAUTHORIZED", "Log in to check out");

  // 2. Validate input: the client sends only { id, qty }
  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError("BAD_REQUEST", "Invalid cart");

  // 3. Prices come from the database, never from the client
  const priced = await priceCart(parsed.data.items, findProduct);
  if (!priced.ok) return apiError("BAD_REQUEST", `Unknown product: ${priced.unknownId}`);

  const stripe = getStripe();
  if (!stripe) return apiError("INTERNAL", "Payments are not configured");

  // 4. Pending order, then a Stripe Checkout Session (test mode)
  const order = await createPendingOrder(user.id, priced.lines, priced.total);
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    client_reference_id: user.id,
    customer_email: user.email ?? undefined,
    metadata: { orderId: order.id },
    line_items: priced.lines.map((l) => ({
      quantity: l.qty,
      price_data: { currency: "inr", unit_amount: l.price * 100, product_data: { name: l.name } },
    })),
    success_url: `${site}/orders/${order.id}?checkout=success`,
    cancel_url: `${site}/cart`,
  });
  await attachStripeSession(order.id, session.id);

  return NextResponse.json({ url: session.url });
}
