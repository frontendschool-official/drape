---
name: component-rules
description: Use when creating or editing React components in components/ or pages in app/. Covers file structure, naming, props, data fetching, accessibility and loading/empty states.
---

# Component rules

## Structure

- One component per file, named in PascalCase (`CartItem.tsx` exports `CartItem`).
- Props are typed with an `interface <Name>Props`.
- Fetch data in pages (server components), not in components. Components only receive props.
- Client components (`"use client"`) only when they need state, effects or event handlers.

## Accessibility

- Every `<img>` (or image placeholder with `role="img"`) has meaningful alt text / `aria-label`.
- Every button has a visible label. Icon-only buttons need `aria-label`.
- Visible focus ring on every interactive element (`focus:ring-2 focus:ring-ink`).
- Form inputs have a `<label>` (use `sr-only` if it must be hidden).

## States

- Every list has an **empty state** and a **loading state** (skeleton).
- Show prices with `formatPrice()`; never hand-format currency.
