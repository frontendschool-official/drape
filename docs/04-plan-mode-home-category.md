# Chapter 04: Build Home and Category with plan mode

**Ticket DRP-3:** build the Home and Category pages: 6 components, 2 routes.

## Steps

1. Press **Shift+Tab** until you see _plan mode_. In plan mode Claude reads and thinks, but does not change files.
2. Ask:

   ```
   Plan the Home + Category pages from the Figma frames.
   ```

3. Review the plan. This is the cheapest moment to fix a mistake. The change made in the video: **the product card must be shared by both pages.**
4. Approve, and Claude builds:
   - `components/Header.tsx`, `SearchBar.tsx`, `CategoryChips.tsx`, `ProductCard.tsx` (shared), `ProductGrid.tsx`
   - `app/page.tsx`, `app/category/[slug]/page.tsx`
5. Compare with the Figma frames, then commit a small, clear step.

## Common mistake

Skipping plan mode on multi-file work. You end up with two ProductCard components, one per page. Plan → review → build.
