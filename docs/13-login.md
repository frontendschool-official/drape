# Chapter 13: Login with Supabase Auth

## Context first

Switching from database work to login is a new task, so run `/clear`. CLAUDE.md and the skills load again automatically.

As the project grows, split CLAUDE.md by folder. Claude reads the file closest to the code it is working on:

- [`CLAUDE.md`](../CLAUDE.md): project-wide rules
- [`app/CLAUDE.md`](../app/CLAUDE.md): frontend rules
- [`app/api/CLAUDE.md`](../app/api/CLAUDE.md): backend rules

## Build it

```
Add email login with Supabase Auth. Protect /checkout and /orders.
```

- [`app/login`](../app/login/page.tsx) and [`app/signup`](../app/signup/page.tsx) pages ([`AuthForm`](../components/AuthForm.tsx))
- [`middleware.ts`](../middleware.ts): keeps the session fresh and sends logged-out users to `/login?next=…`
  (Next.js 16 calls this file `proxy.ts`)
- [`lib/supabase/server.ts`](../lib/supabase/server.ts): `getUser()`, used first thing in protected API routes

Setup: in Supabase, enable **Email** auth, then copy `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` into `.env.local` (see [`.env.example`](../.env.example)).

> Without Supabase env vars, protected pages fail closed in production. Set `DRAPE_DEMO=1` to run the frontend-only demo.

## Common mistake

Protecting only the page. If the API route doesn't check the session, anyone can call it directly. Protect the route **and** the data (row level security, chapter 15).
