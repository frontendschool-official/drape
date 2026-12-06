# Chapter 02: Project memory with /init and CLAUDE.md

**Goal:** give Claude the same briefing a new teammate gets: stack, commands, structure and rules, in every session.

## Steps

1. Create the app (the video uses the App Router, TypeScript and Tailwind):

   ```bash
   npx create-next-app@15 drape --ts --tailwind --app
   cd drape && claude
   ```

2. In Claude, run `/init`. Claude reads the project and writes `CLAUDE.md`.
3. Make it specific. See [`CLAUDE.md`](../CLAUDE.md): stack, commands, structure and the rules that matter.
4. Test it: start a fresh session and ask *"What are the rules for this project?"*

> This repo pins **Next.js 15**, which is what the video shows. In Next.js 16 the `middleware.ts` file (chapter 13) is called `proxy.ts`.

## Common mistake

A 500-line CLAUDE.md. Every line loads in every session, so it fills the context and key rules get lost. Keep it short, and put detail into skills (chapter 03).

## Summary

- `/init` creates CLAUDE.md, which loads every session.
- Keep it short: stack, commands, structure, rules.
