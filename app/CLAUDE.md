# Frontend rules (app/)

- Pages are server components by default; use `"use client"` only for state or events.
- Use the `drape-design-system` and `component-rules` skills for every page.
- Read products through `lib/catalog.ts`; never import the database client in a page.
- Protected pages (`/checkout`, `/orders`) are guarded in `middleware.ts`; don't add ad-hoc redirects.
