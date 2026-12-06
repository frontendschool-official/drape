# Chapter 10: Plan the backend

**Ticket DRP-10:** customers must be able to sign up, order and pay: database, login, payments, API.

Big, cross-cutting work starts in **plan mode** (Shift+Tab):

```
Design the data model + API for DRAPE. Read the frontend first. No code yet.
```

## Data model

```
users ──< orders ──< order_items >── products
```

| Table         | Columns                                                                        |
| ------------- | ------------------------------------------------------------------------------ |
| `products`    | id, name, price, category, color, stock                                        |
| `orders`      | id, user_id, status (`pending` / `paid`), total, stripe_session_id, created_at |
| `order_items` | order_id, product_id, **price at purchase time**, qty                          |
| users         | managed by Supabase Auth (`auth.users`)                                        |

`order_items` keeps the price at the moment of purchase, so old orders stay correct if a price changes.

## API contract

| Route                       | In                   | Out                 | Auth                          |
| --------------------------- | -------------------- | ------------------- | ----------------------------- |
| `POST /api/checkout`        | cart items (id, qty) | Stripe Checkout URL | required                      |
| `POST /api/webhooks/stripe` | Stripe event         | 200                 | Stripe signature              |
| `GET /api/orders`           | —                    | my orders           | required, **own orders only** |

## The change we made while reviewing the plan

> `/api/orders` must only ever return the logged-in user's orders.

Writing this rule into the plan means the security agent (chapter 15) can check it later.

## Common mistake

Building endpoints before the data model. Every endpoint invents its own shape. Schema → API contract → code.
