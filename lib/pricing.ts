import type { Product } from "./products";

export interface PricedLine {
  productId: string;
  name: string;
  /** Whole rupees, read from the database, never from the client */
  price: number;
  qty: number;
}

export type PricingResult =
  | { ok: true; lines: PricedLine[]; total: number }
  | { ok: false; unknownId: string };

/**
 * Prices a cart using server-side product data.
 * `lookup` is the catalogue (database) lookup; injected so this stays unit-testable.
 */
export async function priceCart(
  items: { id: string; qty: number }[],
  lookup: (id: string) => Promise<Product | undefined>,
): Promise<PricingResult> {
  const lines: PricedLine[] = [];
  for (const item of items) {
    const product = await lookup(item.id);
    if (!product) return { ok: false, unknownId: item.id };
    lines.push({ productId: product.id, name: product.name, price: product.price, qty: item.qty });
  }
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  return { ok: true, lines, total };
}
