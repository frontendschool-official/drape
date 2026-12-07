"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import { SHIPPING_METHODS, type ShippingMethod } from "@/lib/shipping";
import { formatPrice } from "@/lib/format";
import { Button } from "./Button";
import { CartEmpty } from "./CartEmpty";
import { CartSkeleton } from "./CartSkeleton";
import { Field } from "./Field";

const FIELDS = [
  { id: "name", label: "Full Name", placeholder: "Enter your full name", autoComplete: "name" },
  {
    id: "address",
    label: "Address",
    placeholder: "Enter your address",
    autoComplete: "street-address",
  },
  { id: "city", label: "City", placeholder: "Enter your city", autoComplete: "address-level2" },
  {
    id: "state",
    label: "State/Province",
    placeholder: "Enter your state/province",
    autoComplete: "address-level1",
  },
  {
    id: "zip",
    label: "Zip/Postal Code",
    placeholder: "Enter your zip/postal code",
    autoComplete: "postal-code",
  },
  {
    id: "phone",
    label: "Phone Number",
    placeholder: "Enter your phone number",
    autoComplete: "tel",
    type: "tel",
  },
] as const;

// The Figma "Shipping" frame: address form, shipping method, "Continue to Payment".
export function CheckoutForm() {
  const router = useRouter();
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const [method, setMethod] = useState<ShippingMethod>("standard");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!hydrated) return <CartSkeleton />;
  if (items.length === 0) return <CartEmpty />;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const address = Object.fromEntries(FIELDS.map((f) => [f.id, String(form.get(f.id) ?? "")]));
    // Send ids, sizes, quantities and the address. The server reads prices and fees (chapter 12).
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ id: i.id, size: i.size, qty: i.qty })),
        shipping: { method, address },
      }),
    });
    if (res.status === 401) return router.push("/login?next=/checkout");
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.url) {
      setBusy(false);
      return setError(data?.error?.message ?? "Something went wrong");
    }
    window.location.assign(data.url); // Stripe-hosted payment page
  }

  return (
    <form onSubmit={onSubmit}>
      {FIELDS.map((f) => (
        <Field key={f.id} {...f} required />
      ))}

      <fieldset>
        <legend className="px-4 pb-3 pt-5 text-heading font-bold">Shipping Method</legend>
        <div className="flex flex-col gap-3 p-4">
          {(Object.keys(SHIPPING_METHODS) as ShippingMethod[]).map((m) => {
            const opt = SHIPPING_METHODS[m];
            return (
              <label
                key={m}
                className="flex cursor-pointer items-center gap-4 rounded-card border border-line p-4 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white"
              >
                <span className="flex-1">
                  <span className="block text-small font-medium">{opt.label}</span>
                  <span className="block text-small text-muted">
                    {opt.fee === 0 ? "Free" : formatPrice(opt.fee)}
                  </span>
                </span>
                <input
                  type="radio"
                  name="method"
                  value={m}
                  checked={method === m}
                  onChange={() => setMethod(m)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className="size-5 rounded-full border-2 border-line peer-checked:border-primary peer-checked:bg-[radial-gradient(circle,#0d80f2_40%,transparent_45%)]"
                />
              </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="px-4 text-small text-red-400">
          {error}
        </p>
      )}
      <div className="sticky bottom-24 bg-bg px-4 py-3">
        <Button type="submit" disabled={busy}>
          {busy ? "Opening payment…" : "Continue to Payment"}
        </Button>
      </div>
    </form>
  );
}
