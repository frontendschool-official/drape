"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import type { NewLine } from "@/lib/cart";
import { COLORS, SIZES } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { Button } from "./Button";

interface ProductPurchaseProps {
  product: Omit<NewLine, "size">;
  /** Rendered between the pickers and the sticky Add to Cart bar (the reviews). */
  children?: React.ReactNode;
}

// Size and colour pickers plus the bottom "price | Add to Cart" bar from the product frame.
export function ProductPurchase({ product, children }: ProductPurchaseProps) {
  const add = useCart((s) => s.add);
  const [size, setSize] = useState<string>("M");
  const [color, setColor] = useState<string>(COLORS[0].name);
  const [added, setAdded] = useState(false);

  return (
    <>
      <fieldset>
        <legend className="px-4 pb-2 pt-4 text-title font-bold">Size</legend>
        <div className="flex flex-wrap gap-3 p-3">
          {SIZES.map((s) => (
            <label key={s} className="cursor-pointer">
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                onChange={() => setSize(s)}
                className="peer sr-only"
              />
              <span className="flex h-8 items-center rounded-card bg-surface px-4 text-small font-medium peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-white">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="px-4 pb-2 pt-4 text-title font-bold">Color</legend>
        <div className="flex flex-wrap gap-5 p-4">
          {COLORS.map((c) => (
            <label key={c.name} className="cursor-pointer">
              <input
                type="radio"
                name="color"
                value={c.name}
                checked={color === c.name}
                onChange={() => setColor(c.name)}
                className="peer sr-only"
              />
              <span className="sr-only">{c.name}</span>
              <span
                aria-hidden
                className="block size-10 rounded-full border border-line peer-checked:border-[3px] peer-checked:border-bg peer-checked:ring-2 peer-checked:ring-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary"
                style={{ backgroundColor: c.value }}
              />
            </label>
          ))}
        </div>
      </fieldset>

      {children}

      <div className="sticky bottom-24 z-10 flex gap-3 bg-bg px-4 py-3">
        <p className="flex h-12 min-w-[84px] items-center justify-center rounded-card bg-surface px-4 text-body font-bold">
          {formatPrice(product.price)}
        </p>
        <Button
          onClick={() => {
            add({ ...product, size });
            setAdded(true);
          }}
        >
          Add to Cart
        </Button>
        <p role="status" className="sr-only">
          {added ? `${product.name}, size ${size}, added to cart` : ""}
        </p>
      </div>
    </>
  );
}
