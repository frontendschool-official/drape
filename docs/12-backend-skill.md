# Chapter 12: Backend skill, create + update

The backend needs a skill too: [`api-conventions`](../.claude/skills/api-conventions/SKILL.md).

- Validate every input with Zod ([`lib/validation.ts`](../lib/validation.ts))
- One error format: `{ error: { code, message } }` ([`lib/api.ts`](../lib/api.ts))
- Protected routes check the session first (wired in chapter 13)
- DB calls live in `lib/`, not in routes

## Live failure

Claude's first `POST /api/checkout` used the **price sent from the browser**. Anyone could change it and pay $0.01 for a sweater. That version is its own commit; compare it with the fix:

```bash
git log --oneline -- app/api/checkout/route.ts
```

## The fix, at the source

1. Add one rule to the skill: **never trust prices, totals or user ids from the client.**
2. Claude rebuilds the route: the client sends only `{ id, qty }`, and [`lib/pricing.ts`](../lib/pricing.ts) reads every price from the database. Tests: [`lib/pricing.test.ts`](../lib/pricing.test.ts).

## Common mistake

Trusting the client. The server decides what things cost and who the user is.
