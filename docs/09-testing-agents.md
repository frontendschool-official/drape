# Chapter 09: Agents, the testing team

A **subagent** is a specialist with its own instructions, its own tools and its own fresh context. The main Claude hands it a job, and it returns a short report, so the main conversation stays clean.

Agents live in `.claude/agents/`, one file each. You can also create them with the `/agents` command.

| Agent                                                   | Job                                                 | Tools                               |
| ------------------------------------------------------- | --------------------------------------------------- | ----------------------------------- |
| [`tester`](../.claude/agents/tester.md)                 | Vitest unit tests + Playwright flows, then run them | Read, Edit, Write, Bash, Glob, Grep |
| [`designer-check`](../.claude/agents/designer-check.md) | Screenshot pages and compare with Figma frames      | Read, Bash, Glob, Figma MCP (read)  |
| [`reviewer`](../.claude/agents/reviewer.md)             | Bugs, accessibility, performance; **read only**     | Read, Grep, Glob                    |

## Run them

```
Run the tester, designer-check and reviewer agents on the frontend.
```

## Tests in this repo

```bash
npm test                 # Vitest: lib/cart.test.ts
npx playwright install   # first time only
npm run test:e2e         # Playwright: e2e/shop.spec.ts
```

## Common mistake

An agent with every tool and a vague job ("check the code"). It wanders, edits things it shouldn't, and its report is useless. One job, the fewest tools, a clear report format.
