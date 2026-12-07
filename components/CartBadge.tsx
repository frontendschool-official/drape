"use client";

import { useCart } from "@/lib/cart-store";
import { countItems } from "@/lib/cart";
import { useHydrated } from "@/lib/use-hydrated";

/** Item count on the Cart tab. Hidden when the cart is empty or not hydrated yet. */
export function CartBadge() {
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const count = hydrated ? countItems(items) : 0;
  if (count === 0) return null;
  return (
    <span
      data-testid="cart-count"
      aria-label={`${count} items in cart`}
      className="absolute -right-2.5 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold leading-none text-white"
    >
      {count}
    </span>
  );
}
