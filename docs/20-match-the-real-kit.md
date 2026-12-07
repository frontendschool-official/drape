# 20 · Update: matching the real Figma kit

The first build of DRAPE used a placeholder design (light beige, invented tokens), because the kit could not be read at the time, and chapters 03–19 in the history still look that way. This commit rebuilds the UI from the real file, as the videos show it, the same way chapter 03 describes: Figma MCP first, code second.

## What Claude did

1. `create_session` on the file, then `get_design_context` on each frame (Home, product page, Cart, Categories, Shipping, Order Placed). The file has no variables (`get_variable_defs` returns `{}`), so the tokens were read from the generated reference code.
2. Downloaded every photo and icon into `public/` with `curl`. The asset URLs the MCP returns expire after 7 days, so the app never uses them.
3. Rewrote `.claude/skills/drape-design-system/SKILL.md` with the real tokens **before** touching a component, then rebuilt the UI from the skill.
4. Compared screenshots of each page with the frames (what the `designer-check` agent does) and fixed the gaps, e.g. pinning the cart summary to the bottom.

## What changed

| Before (ch03–ch19)         | After (Figma kit)                                          |
| -------------------------- | ---------------------------------------------------------- |
| Beige `#FAF7F2`, Inter     | Dark navy `#0f1a24`, Poppins, accent blue `#0d80f2`        |
| Colour blocks for products | The kit's six products and photos                          |
| Prices in whole rupees     | Prices in **cents**, US dollars (as in the kit)            |
| Header with a cart badge   | Bottom tab bar: Home, Categories, Cart, Profile            |
| One cart line per product  | One line per product **and size**, with −/+ steppers       |
| Checkout: 4 fields         | Shipping frame: 6 fields + Standard (free) / Express ($10) |
| Order page: status only    | Order Placed frame: delivery window, address, summary      |

New routes: `/categories`, `/collection/[slug]` (the Home chips), `/search`, `/profile`.

## Backend changes

- Migration `drizzle/0002_figma_kit.sql`: `products.color` → `image`, `products.description`, `order_items.size` (primary key is now order + product + size), `orders.shipping_method`, `shipping_fee`, `shipping_address`. It clears development data, which was priced in rupees. Re-run `drizzle/seed.sql` afterwards.
- `/api/checkout` now validates `{ items: [{ id, size, qty }], shipping: { method, address } }`. The fee comes from `lib/shipping.ts` on the server and is sent to Stripe as a shipping option; the order total includes it.

## Try it

```bash
npm run db:migrate && psql "$DATABASE_URL" -f drizzle/seed.sql   # dev project only
npm run dev
```
