"use client";

import { useCart } from "@/lib/cart-store";
import type { NewLine } from "@/lib/cart";
import { Button } from "./Button";

interface AddToCartButtonProps {
  product: NewLine;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const add = useCart((s) => s.add);
  return <Button onClick={() => add(product)}>Add to cart</Button>;
}
