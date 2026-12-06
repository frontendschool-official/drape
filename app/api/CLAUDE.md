# Backend rules (app/api/)

- Follow the `api-conventions` skill for every route.
- Get the user with `getUser()` from `lib/supabase/server.ts`, first thing in a protected route.
- Never trust prices, totals or user ids from the request body.
- Webhooks verify their signature before doing anything else.
