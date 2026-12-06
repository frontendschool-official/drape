---
name: drape-design-system
description: Use for ANY DRAPE UI work — pages, components and styling. Contains the design tokens and component rules extracted from the DRAPE Figma file.
---

# DRAPE design system

These values were extracted from the DRAPE Figma file through the Figma MCP. Use the Tailwind theme names, never raw hex values.

## Tokens

| Token                       | Value     | Tailwind             |
| --------------------------- | --------- | -------------------- |
| Background                  | `#FAF7F2` | `bg-bg`              |
| Surface                     | `#EFE9E0` | `bg-surface`         |
| Ink (text, primary)         | `#1D1B19` | `text-ink`, `bg-ink` |
| Accent (prices, highlights) | `#B4532A` | `text-accent`        |
| Muted text                  | `#777777` | `text-muted`         |

- Font: Inter. Headings 800, labels 600, body 400.
- Spacing scale: 4 / 8 / 12 / 16 / 24 px.
- Radius: cards 12px (`rounded-card`), buttons 14px (`rounded-button`), chips fully rounded (`rounded-full`).

## Components

- **ProductCard**: radius 12, image ratio 4:5, name 600, price in the accent colour.
- **Category chip**: `bg-surface`, active chip `bg-ink text-bg`.
- Logo: "DRAPE", Inter 800, letter-spacing 12%.

## Buttons

- **Primary**: solid ink background, white text, full width on mobile, radius 14px, 600 weight. Never an outline button for a primary action.
- **Secondary**: `bg-surface text-ink`, same size and radius.
- Use `components/Button.tsx`; do not hand-style buttons.

## Price

- Inter 800 (`font-extrabold`), accent colour (`text-accent`), formatted with `formatPrice()` from `lib/format.ts`.

## Example

```tsx
<p className="text-2xl font-extrabold text-accent">{formatPrice(product.price)}</p>
<Button>Add to cart</Button>
// Button primary = "w-full rounded-button bg-ink py-3 font-semibold text-white"
```
