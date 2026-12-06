"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { countItems } from "@/lib/cart";
import { useHydrated } from "@/lib/use-hydrated";

export function CartBadge() {
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const count = hydrated ? countItems(items) : 0;
  return (
    <Link
      href="/cart"
      aria-label={`Cart, ${count} items`}
      className="relative flex h-7 w-7 items-center justify-center rounded-md border-2 border-ink focus:outline-none focus:ring-2 focus:ring-ink"
    >
      <span aria-hidden className="text-xs">
        🛍
      </span>
      {count > 0 && (
        <span
          data-testid="cart-count"
          className="absolute -right-3 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-extrabold text-white"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
