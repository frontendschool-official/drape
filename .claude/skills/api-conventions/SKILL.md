---
name: api-conventions
description: Use when creating or editing API routes (app/api/**) or server actions in DRAPE. Defines validation, the error format, auth checks and where database code lives.
---

# API conventions

- **Validate every input with Zod** (`lib/validation.ts`). Never read `req.json()` without parsing it.
- **Errors use one shape:** `{ "error": { "code": "BAD_REQUEST", "message": "…" } }`, built with `apiError()` from `lib/api.ts`.
  Status codes: 400 bad input, 401 not logged in, 403 not allowed, 404 not found, 500 unexpected.
- **Protected routes check the session first**, before reading the body.
- **Database calls live in `lib/`**, never inside the route file.
- **NEVER trust prices, totals or user ids from the client.** Read prices from the database (`lib/pricing.ts`) and the user id from the session.
- Routes return JSON only; never leak stack traces or SQL errors.
