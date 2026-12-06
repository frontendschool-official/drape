"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart-store";

/** Empties the local cart after returning from Stripe Checkout. */
export function ClearCartOnSuccess() {
  const clear = useCart((s) => s.clear);
  useEffect(() => clear(), [clear]);
  return null;
}
