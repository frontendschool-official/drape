import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { apiError } from "@/lib/api";
import { getStripe } from "@/lib/stripe";
import { markOrderPaid } from "@/lib/orders";

// Only this signed webhook marks an order as paid, never the success redirect.
export async function POST(req: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) return apiError("INTERNAL", "Payments are not configured");

  const signature = req.headers.get("stripe-signature");
  if (!signature) return apiError("BAD_REQUEST", "Missing signature");

  let event: Stripe.Event;
  try {
    // Verify the signature on the RAW body before trusting anything in it
    event = stripe.webhooks.constructEvent(await req.text(), signature, secret);
  } catch {
    return apiError("BAD_REQUEST", "Invalid signature");
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;
    if (orderId && session.payment_status === "paid") {
      await markOrderPaid(orderId, session.id);
    }
  }

  return NextResponse.json({ received: true });
}
