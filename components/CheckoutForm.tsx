"use client";

import { useCart } from "@/lib/cart-store";
import { cartTotal, countItems } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";
import { Button } from "./Button";
import { CartEmpty } from "./CartEmpty";
import { CartSkeleton } from "./CartSkeleton";

const FIELDS = [
  { id: "name", label: "Full name", autoComplete: "name" },
  { id: "address", label: "Address", autoComplete: "street-address" },
  { id: "city", label: "City", autoComplete: "address-level2" },
  { id: "pin", label: "PIN code", autoComplete: "postal-code" },
];

// Payment is wired up in chapter 14 (Stripe, test mode)
export function CheckoutForm() {
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();

  if (!hydrated) return <CartSkeleton />;
  if (items.length === 0) return <CartEmpty />;

  const total = cartTotal(items);
  return (
    <form className="mt-3" onSubmit={(e) => e.preventDefault()}>
      <div className="flex justify-between rounded-card bg-surface p-3 text-sm">
        <span>{countItems(items)} items</span>
        <b>{formatPrice(total)}</b>
      </div>
      {FIELDS.map((f) => (
        <div key={f.id} className="mt-3">
          <label htmlFor={f.id} className="text-xs text-muted">
            {f.label}
          </label>
          <input
            id={f.id}
            name={f.id}
            required
            autoComplete={f.autoComplete}
            className="mt-1 w-full rounded-card bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ink"
          />
        </div>
      ))}
      <div className="mt-5">
        <Button type="submit">Pay {formatPrice(total)}</Button>
      </div>
    </form>
  );
}
