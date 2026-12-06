# Chapter 03: Build a reusable skill from Figma

**Goal:** teach Claude the design once, so every page uses the same colours, type and spacing.

## How a skill loads

A skill is a folder with a `SKILL.md`. At first Claude only sees the skill's **name** and **description**. When a task matches the description, Claude loads the full instructions. You can have many skills, and they cost almost nothing until they are needed.

## Steps

1. Ask Claude to extract the tokens from the real design:

   ```
   Read the Home + Product frames from Figma and extract the design tokens:
   colours, typography, spacing, radius and the main components.
   ```

2. Create [`.claude/skills/drape-design-system/SKILL.md`](../.claude/skills/drape-design-system/SKILL.md) with a precise `name` and `description`, then the token table and component rules.
3. Put the same tokens into [`tailwind.config.ts`](../tailwind.config.ts), so the skill and the code use the same names (`accent`, `ink`, `bg`…).

## Why not CLAUDE.md?

CLAUDE.md loads in every session, even when you work on the database. The skill loads only for UI work.

## Common mistake

A vague description like "UI stuff". Claude can't tell when to use it, so the skill never loads. Say exactly what it is for and when to use it.
