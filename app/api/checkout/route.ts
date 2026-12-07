import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { checkoutSchema } from "@/lib/validation";
import { priceCart } from "@/lib/pricing";
import { findProduct } from "@/lib/catalog";
import { SHIPPING_METHODS } from "@/lib/shipping";
import { getUser } from "@/lib/supabase/server";
import { getStripe } from "@/lib/stripe";
import { attachStripeSession, createPendingOrder } from "@/lib/orders";

export async function POST(req: Request) {
  // 1. Protected route: session first
  const user = await getUser();
  if (!user) return apiError("UNAUTHORIZED", "Log in to check out");

  // 2. Validate input: items are { id, size, qty }, plus the shipping form
  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError("BAD_REQUEST", "Invalid cart");
  const { items, shipping } = parsed.data;

  // 3. Prices and the shipping fee come from the server, never from the client
  const priced = await priceCart(items, findProduct);
  if (!priced.ok) return apiError("BAD_REQUEST", `Unknown product: ${priced.unknownId}`);
  const method = SHIPPING_METHODS[shipping.method];

  const stripe = getStripe();
  if (!stripe) return apiError("INTERNAL", "Payments are not configured");

  // 4. Pending order, then a Stripe Checkout Session (test mode). Amounts are in cents.
  const order = await createPendingOrder(user.id, priced.lines, priced.total + method.fee, {
    method: shipping.method,
    fee: method.fee,
    address: shipping.address,
  });
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    client_reference_id: user.id,
    customer_email: user.email ?? undefined,
    metadata: { orderId: order.id },
    line_items: priced.lines.map((l) => ({
      quantity: l.qty,
      price_data: {
        currency: "usd",
        unit_amount: l.price,
        product_data: { name: `${l.name} (size ${l.size})` },
      },
    })),
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: method.label,
          fixed_amount: { amount: method.fee, currency: "usd" },
        },
      },
    ],
    success_url: `${site}/orders/${order.id}?checkout=success`,
    cancel_url: `${site}/cart`,
  });
  await attachStripeSession(order.id, session.id);

  return NextResponse.json({ url: session.url });
}
