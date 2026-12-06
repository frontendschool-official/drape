# Chapter 15: Security agent + API tests

## The security agent

[`.claude/agents/security.md`](../.claude/agents/security.md) is **read only**. It checks for missing auth checks, unvalidated input, client-trusted prices or ids, unsigned webhooks, secrets in code, and tables without row level security. It uses the Supabase MCP's read-only `list_tables` and `get_advisors` tools.

```
Run the security agent on the backend.
```

## What it found

> **HIGH** · `orders` · no row level security · a logged-in user can read other people's orders through Supabase's data API.

Fix: [`drizzle/0001_orders_rls.sql`](../drizzle/0001_orders_rls.sql) turns on RLS with an _own orders only_ policy (and the same for `order_items`; products are public to read).

```bash
npm run db:migrate   # dev project
```

> The app server connects with `DATABASE_URL` (a privileged role) and filters by the session user in [`lib/orders.ts`](../lib/orders.ts). RLS protects the _other_ door: direct calls to Supabase's data API with a user's token.

## Tests for the unhappy paths

[`app/api/api.test.ts`](../app/api/api.test.ts) (Vitest):

- checkout logged out → **401**
- bad input → **400** in the shared error format
- price comes from the DB, not the client
- `/api/orders` returns only the session user's orders
- webhook with a bad signature → **400**, nothing marked paid

Full journey (needs Supabase + Stripe test mode): [`e2e/checkout.spec.ts`](../e2e/checkout.spec.ts), run with `E2E_FULL=1`.

## Common mistake

Only testing the happy path. Test logged-out users, bad input and other people's data.
