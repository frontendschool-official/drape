# Chapter 06: A second skill, component rules

The design skill is about **how things look**. [`component-rules`](../.claude/skills/component-rules/SKILL.md) is about **how components are written**: structure, naming, props, accessibility, and empty and loading states.

## Steps

1. Create `.claude/skills/component-rules/SKILL.md` with a description that says _when_ to use it (creating or editing React components).
2. Ask Claude to build the Cart page. Both skills load, because the task matches both descriptions.
3. The result has an **empty state** ([`CartEmpty`](../components/CartEmpty.tsx)), a **loading state** ([`CartSkeleton`](../components/CartSkeleton.tsx)) and proper labels ([`CartItem`](../components/CartItem.tsx)). Nobody asked for those in the prompt. The skill did.

## Common mistake

One giant skill for everything. It loads for every task, it's hard to update, and the rules start to conflict. Make small, focused skills that combine.
