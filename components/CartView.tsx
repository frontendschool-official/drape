"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { cartTotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";
import { CartItem } from "./CartItem";
import { CartEmpty } from "./CartEmpty";
import { CartSkeleton } from "./CartSkeleton";

export function CartView() {
  const { items, remove, setQty } = useCart();
  const hydrated = useHydrated();

  if (!hydrated) return <CartSkeleton />;
  if (items.length === 0) return <CartEmpty />;

  return (
    <>
      <ul className="mt-2 divide-y divide-surface">
        {items.map((line) => (
          <CartItem key={line.id} line={line} onRemove={remove} onQtyChange={setQty} />
        ))}
      </ul>
      <div className="mt-4 flex justify-between border-t border-surface pt-3 text-sm font-bold">
        <span>Total</span>
        <span data-testid="cart-total">{formatPrice(cartTotal(items))}</span>
      </div>
      <Link
        href="/checkout"
        className="mt-4 block w-full rounded-button bg-ink py-3 text-center text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2"
      >
        Checkout
      </Link>
    </>
  );
}
