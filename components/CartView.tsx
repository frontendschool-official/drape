"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { cartTotal, lineKey } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";
import { buttonClass } from "./Button";
import { CartItem } from "./CartItem";
import { CartEmpty } from "./CartEmpty";
import { CartSkeleton } from "./CartSkeleton";
import { SummaryRow } from "./SummaryRow";

export function CartView() {
  const { items, setQty } = useCart();
  const hydrated = useHydrated();

  if (!hydrated) return <CartSkeleton />;
  if (items.length === 0) return <CartEmpty />;

  const subtotal = cartTotal(items);
  return (
    <>
      <ul>
        {items.map((line) => (
          <CartItem key={lineKey(line)} line={line} onQtyChange={setQty} />
        ))}
      </ul>
      <div className="sticky bottom-24 mt-auto bg-bg">
        <dl>
          <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
          {/* Standard shipping is free; express is chosen (and priced) on the next screen */}
          <SummaryRow label="Shipping" value="Free" />
          <SummaryRow label="Taxes" value="Included" />
          <SummaryRow label="Total" value={formatPrice(subtotal)} testId="cart-total" />
        </dl>
        <div className="px-4 py-3">
          <Link href="/checkout" className={buttonClass()}>
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </>
  );
}
