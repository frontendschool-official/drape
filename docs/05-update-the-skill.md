# Chapter 05: Update the skill, before → after

**Ticket DRP-4:** build the Product page. The designer's review found two problems:

1. The *Add to cart* button was a rounded **outline** button; the design has a **solid ink** button.
2. The price was regular weight; the design uses **extra bold**.

## Fix the cause, not the symptom

The skill never described buttons or prices, so every new page would repeat the mistake. Instead of patching the page, we updated [`SKILL.md`](../.claude/skills/drape-design-system/SKILL.md):

- a **Buttons** section (primary = solid ink, white text, full width, radius 14)
- a **Price** section (Inter 800, accent colour)
- a short **Example**: Claude copies a good example very reliably

Then:

```
Rebuild the Product page using the updated skill.
```

Proof that the source is fixed: the Cart page (chapter 06) gets the right button on the first try.

Compare the skill before and after: `git diff HEAD~1 -- .claude/skills`

## Common mistake

Patching only the page. It looks fixed today, and the next page repeats the error tomorrow.
