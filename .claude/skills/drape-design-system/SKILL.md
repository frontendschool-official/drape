---
name: drape-design-system
description: Use for ANY DRAPE UI work — pages, components and styling. Contains the design tokens and component rules extracted from the DRAPE Figma file.
---

# DRAPE design system

Extracted from the Figma kit "E-Commerce App UI Kit – Fashion & Clothing Store" (file `DgpLQw7Jw21lx0FI3hG38p`) through the Figma MCP. The file has no variables, so these values were read from `get_design_context` on each frame. Use the Tailwind theme names, never raw hex values.

## Tokens

| Token                                | Value     | Tailwind                     |
| ------------------------------------ | --------- | ---------------------------- |
| Background (every screen)            | `#0f1a24` | `bg-bg`                      |
| Surface (chips, inputs, steppers)    | `#21364a` | `bg-surface`                 |
| Nav bar, category tiles              | `#172633` | `bg-nav`                     |
| Lines (borders, empty rating bars)   | `#304d69` | `border-line`, `bg-line`     |
| Muted text (prices, sizes, captions) | `#8fadcc` | `text-muted`                 |
| Primary (CTA, stars, rating bars)    | `#0d80f2` | `bg-primary`, `text-primary` |
| Text                                 | `#ffffff` | `text-white`                 |

## Type: Poppins (self-hosted with `@fontsource/poppins`)

| Use                      | Size / line height | Weight           | Tailwind                 |
| ------------------------ | ------------------ | ---------------- | ------------------------ |
| Screen title (header)    | 18 / 23            | Bold             | `text-title font-bold`   |
| Page heading             | 22 / 28            | Bold             | `text-heading font-bold` |
| Section heading ("Size") | 18 / 23            | Bold             | `text-title font-bold`   |
| Product name, labels     | 16 / 24            | Medium           | `text-body font-medium`  |
| Body copy                | 16 / 24            | Regular          | `text-body`              |
| Prices, chips, captions  | 14 / 21            | Regular / Medium | `text-small`             |
| Tab labels               | 12 / 18            | Medium           | `text-tab font-medium`   |
| Big rating ("4.5")       | 36 / 45            | Black            | `text-rating font-black` |

## Spacing and radius

- Screen padding 16px (`px-4`). Grid gap 12px (`gap-3`). Rows `py-2`, sections `pt-4 pb-2`.
- Radius 8px everywhere (`rounded-card`, `rounded-button`); steppers and swatches are circles.

## Layout

- Every screen: `AppHeader` (48px back button, centred title, optional 48px action) and the fixed `BottomNav` (Home, Categories, Cart, Profile; active tab white, the rest `text-muted`).
- Bottom actions (Add to Cart, Proceed to Checkout) stick above the nav: `sticky bottom-24 bg-bg`.

## Components

- **ProductCard**: photo 3:4, `rounded-card`, name `text-body font-medium`, price `text-small text-muted`. Never use a colour block instead of the photo.
- **Chip**: `h-8 px-4 rounded-card bg-surface text-small font-medium`. The active chip is `bg-primary`.
- **Input**: label `text-body font-medium pb-2`, field `h-14 rounded-card bg-surface p-4 placeholder:text-muted`.
- **Radio card**: `rounded-card border border-line p-4`; checked radio is the primary ring.
- **Stepper**: two 28px `rounded-full bg-surface` buttons around the quantity.
- **Category tile**: `bg-nav border border-line rounded-card p-4`, 40px photo, label `font-bold`.
- Photos live in `public/` (downloaded from Figma). Never hotlink Figma asset URLs.

## Buttons

- **Primary**: `h-12 rounded-button bg-primary font-bold text-white`, full width. Never an outline button for a primary action.
- **Secondary**: `bg-surface`, same size.
- Use `components/Button.tsx` (or `buttonClass()` for links); do not hand-style buttons.

## Price

- Formatted with `formatPrice()` from `lib/format.ts`. Prices are stored in **cents** (USD): `4999` → `$49.99`.

## Example

```tsx
<p className="text-small text-muted">{formatPrice(product.price)}</p>
<Button>Add to Cart</Button>
// primary = "h-12 w-full rounded-button bg-primary px-5 text-body font-bold text-white"
```
