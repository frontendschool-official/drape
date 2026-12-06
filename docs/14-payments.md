# Chapter 14: Payments with Stripe (test mode)

Test mode only: no real money moves.

## The flow

1. **Our server** ([`/api/checkout`](../app/api/checkout/route.ts)) checks the session, reads prices from the DB, creates a _pending_ order and a Stripe Checkout Session.
2. **Stripe's page** takes the payment.
3. **Our webhook** ([`/api/webhooks/stripe`](../app/api/webhooks/stripe/route.ts)) verifies Stripe's signature, then on `checkout.session.completed` marks the order as paid ([`markOrderPaid`](../lib/orders.ts)).

The success page ([`/orders/[id]`](../app/orders/[id]/page.tsx)) only **shows** the status from the database. It never marks anything as paid.

## Run it locally

```bash
# .env.local: STRIPE_SECRET_KEY=sk_test_... (test mode key)
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
# copy the whsec_... it prints into STRIPE_WEBHOOK_SECRET, then restart `npm run dev`
```

Pay with Stripe's test card **4242 4242 4242 4242**, any future expiry date and any CVC.

## Common mistake

Trusting the redirect. Anyone can open the success page by hand. Only the signed webhook proves a payment happened.
