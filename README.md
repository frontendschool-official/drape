# DRAPE: Claude Code Masterclass, Figma to Production

[![CI](https://github.com/frontendschool-official/drape/actions/workflows/ci.yml/badge.svg)](https://github.com/frontendschool-official/drape/actions/workflows/ci.yml)
![Next.js 15](https://img.shields.io/badge/Next.js-15-000?logo=nextdotjs)
![Claude Code](https://img.shields.io/badge/built%20with-Claude%20Code-d97757)
[![MIT](https://img.shields.io/badge/licence-MIT-blue)](LICENSE)

Companion code for the **[frontendschool.in](https://frontendschool.in) Claude Code Masterclass**: a fashion store taken from a Figma design to a tested, deployed full-stack app with Claude Code, its skills, agents, hooks and MCP servers.

![DRAPE: Home, Product, Cart, Categories and Shipping screens](docs/images/screens.png)

**Every chapter of the video is a commit.** Read the history from the first commit to see the project grow, step by step.

```bash
git log --reverse --oneline
git checkout <commit>   # jump to any chapter
```

## Chapters

### Part 1: Figma → tested frontend

| #   | Chapter                    | What's added                                                           | Guide                                         |
| --- | -------------------------- | ---------------------------------------------------------------------- | --------------------------------------------- |
| 01  | Connect Claude to Figma    | `.mcp.json` (Figma MCP)                                                | [docs/01](docs/01-connect-claude-to-figma.md) |
| 02  | Project memory             | Next.js scaffold, `CLAUDE.md`                                          | [docs/02](docs/02-project-memory.md)          |
| 03  | Build a skill from Figma   | `.claude/skills/drape-design-system`, Tailwind tokens                  | [docs/03](docs/03-build-a-skill.md)           |
| 04  | Plan mode: Home + Category | components, 2 routes                                                   | [docs/04](docs/04-plan-mode-home-category.md) |
| 05  | Update the skill           | buttons, price and example rules, Product page                         | [docs/05](docs/05-update-the-skill.md)        |
| 06  | A second skill             | `.claude/skills/component-rules`, Cart components                      | [docs/06](docs/06-second-skill.md)            |
| 07  | Manage context             | `/context`, `/compact`, `/clear`                                       | [docs/07](docs/07-manage-context.md)          |
| 08  | Cart state + checkout UI   | Zustand store (buggy version, then the fix)                            | [docs/08](docs/08-cart-state.md)              |
| 09  | The testing team           | `.claude/agents` tester, designer-check, reviewer, Vitest + Playwright | [docs/09](docs/09-testing-agents.md)          |

### Part 2: Backend → production

| #   | Chapter               | What's added                                                      | Guide                                  |
| --- | --------------------- | ----------------------------------------------------------------- | -------------------------------------- |
| 10  | Plan the backend      | data model + API contract                                         | [docs/10](docs/10-plan-the-backend.md) |
| 11  | Database              | Supabase MCP (dev, read-only), Drizzle schema + migration         | [docs/11](docs/11-database.md)         |
| 12  | Backend skill         | `.claude/skills/api-conventions` (client-price bug, then the fix) | [docs/12](docs/12-backend-skill.md)    |
| 13  | Login                 | Supabase Auth, middleware, folder `CLAUDE.md` files               | [docs/13](docs/13-login.md)            |
| 14  | Payments              | Stripe Checkout (test mode) + signed webhook                      | [docs/14](docs/14-payments.md)         |
| 15  | Security agent        | `.claude/agents/security.md`, RLS migration, API tests            | [docs/15](docs/15-security-agent.md)   |
| 16  | Hooks                 | `.claude/settings.json` + `.claude/hooks/*`                       | [docs/16](docs/16-hooks.md)            |
| 17  | Ship it               | GitHub Actions CI, PR template, daily health check, Vercel        | [docs/17](docs/17-ship-it.md)          |
| 18  | Bonus: Code Connect   | `figma/Button.figma.tsx`                                          | [docs/18](docs/18-code-connect.md)     |
| 19  | Lessons + cheat sheet |                                                                   | [docs/19](docs/19-cheat-sheet.md)      |

### Chapter 20: match the real Figma kit

The videos show the app as it looks in the real Figma kit (dark theme, Poppins, the kit's products and photos, bottom tab bar). In the commit history, chapters 03–19 still use an earlier placeholder look; the **ch20** commit rebuilds the UI from the kit through the Figma MCP, with sizes, shipping methods and the Order Placed page. See [docs/20](docs/20-match-the-real-kit.md) for what changed and [docs/figma-frames.md](docs/figma-frames.md) for the frame behind each route.

## What's in `.claude/`

```
.claude/
├── skills/
│   ├── drape-design-system/SKILL.md   # tokens + component rules from Figma (ch03, ch05)
│   ├── component-rules/SKILL.md       # structure, a11y, empty/loading states (ch06)
│   └── api-conventions/SKILL.md       # Zod, error format, auth, never trust the client (ch12)
├── agents/
│   ├── tester.md                      # Vitest + Playwright (ch09)
│   ├── designer-check.md              # compare pages with Figma frames (ch09)
│   ├── reviewer.md                    # bugs, a11y, perf; read-only (ch09)
│   └── security.md                    # auth, input, secrets, RLS; read-only (ch15)
├── hooks/                             # format.sh, protect.sh, check.sh (ch16)
└── settings.json                      # hook configuration (ch16)
```

Plus [`CLAUDE.md`](CLAUDE.md), [`app/CLAUDE.md`](app/CLAUDE.md), [`app/api/CLAUDE.md`](app/api/CLAUDE.md) and [`.mcp.json`](.mcp.json).

## Run it

**Frontend only (no setup):**

```bash
npm install
npm run dev          # http://localhost:3000, static catalogue, cart in localStorage
```

**Full stack (Part 2):** copy [`.env.example`](.env.example) to `.env.local`, then:

1. Supabase **development** project: run `npm run db:migrate`, then [`drizzle/seed.sql`](drizzle/seed.sql); enable Email auth.
2. Stripe **test mode** keys, and `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.
3. `npm run dev` and pay with the test card `4242 4242 4242 4242`.

**Checks:**

```bash
npm run lint && npm run typecheck && npm test   # unit + API tests
npx playwright install chromium && npm run test:e2e
```

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind · Zustand · Supabase (Postgres + Auth) · Drizzle · Zod · Stripe (test mode) · Vitest · Playwright · GitHub Actions · Vercel

## Design credit

UI based on the free Figma Community kit [E-Commerce App UI Kit – Fashion & Clothing Store](https://www.figma.com/community/file/1554224973138643829). All credit for the design goes to its designer. DRAPE is a fictional brand made for teaching.

## Notes

- Claude Code, MCP servers and these libraries change often. Check the official docs for the latest commands.
- Stripe is test mode only. Never commit real keys: the `protect.sh` hook blocks edits to `.env` files.
- Made for learning. Review the security setup before using any of it in production.

---

Made by [frontendschool.in](https://frontendschool.in) · MIT licence
