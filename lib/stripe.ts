import "server-only";
import Stripe from "stripe";

let _stripe: Stripe | null = null;

/** Stripe client (test mode keys only in development). Null when STRIPE_SECRET_KEY is not set. */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!_stripe) _stripe = new Stripe(key);
  return _stripe;
}
