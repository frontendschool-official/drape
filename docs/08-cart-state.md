# Chapter 08: Cart state and checkout UI

**Bug DRP-7 (from QA):** the cart empties on refresh.

## Steps

1. Ask for a persisted cart store:

   ```
   Create a persisted Zustand cart store: add, remove, setQty, total.
   ```

   → [`lib/cart-store.ts`](../lib/cart-store.ts) (Zustand + `persist`, saved under `drape-cart`) and pure, testable functions in [`lib/cart.ts`](../lib/cart.ts).

2. **Run it and click through.** Add the Wool Blend Scarf twice: the badge says **3**, not 2.
   The first version incremented the quantity _and_ pushed a new line. That version is in its own commit, so you can see it.
3. Give Claude exact reproduction steps:

   ```
   Bug: add the same item twice → badge shows 3, expected 2.
   Steps: open /product/wool-blend-scarf, click Add to Cart twice.
   ```

   Fixed in the following commit: increment the existing line, or add a new one, never both.

4. Checkout page UI: order summary, address form and pay button. Payment comes in chapter 14.

See the fix: `git log --oneline -- lib/cart.ts` then `git diff <first>..<fix> -- lib/cart.ts`

## Common mistake

Trusting "done". Always run it and click through, especially for state and data.
