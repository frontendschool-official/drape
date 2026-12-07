import type { Product } from "./products";

export interface PricedLine {
  productId: string;
  name: string;
  size: string;
  /** Cents, read from the database, never from the client */
  price: number;
  qty: number;
}

export type PricingResult =
  { ok: true; lines: PricedLine[]; total: number } | { ok: false; unknownId: string };

/**
 * Prices a cart using server-side product data.
 * `lookup` is the catalogue (database) lookup; injected so this stays unit-testable.
 */
export async function priceCart(
  items: { id: string; size: string; qty: number }[],
  lookup: (id: string) => Promise<Product | undefined>,
): Promise<PricingResult> {
  const lines: PricedLine[] = [];
  for (const item of items) {
    const product = await lookup(item.id);
    if (!product) return { ok: false, unknownId: item.id };
    // Same product and size sent twice: merge into one line (order_items is keyed on both)
    const same = lines.find((l) => l.productId === product.id && l.size === item.size);
    if (same) {
      same.qty += item.qty;
      continue;
    }
    lines.push({
      productId: product.id,
      name: product.name,
      size: item.size,
      price: product.price,
      qty: item.qty,
    });
  }
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  return { ok: true, lines, total };
}
