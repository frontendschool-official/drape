"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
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

export function CheckoutForm() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!hydrated) return <CartSkeleton />;
  if (items.length === 0) return <CartEmpty />;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    // Send only ids and quantities. The server reads the prices (chapter 12).
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: items.map((i) => ({ id: i.id, qty: i.qty })) }),
    });
    if (res.status === 401) return router.push("/login?next=/checkout");
    const data = await res.json();
    if (!res.ok || !data.url) {
      setBusy(false);
      return setError(data?.error?.message ?? "Something went wrong");
    }
    window.location.assign(data.url); // Stripe-hosted payment page
  }

  const total = cartTotal(items);
  return (
    <form className="mt-3" onSubmit={onSubmit}>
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
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-5">
        <Button type="submit" disabled={busy}>
          Pay {formatPrice(total)}
        </Button>
      </div>
    </form>
  );
}
