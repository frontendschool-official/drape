export interface CartLine {
  id: string;
  name: string;
  /** Cents, for display only. The server re-reads prices at checkout (chapter 12). */
  price: number;
  image: string;
  size: string;
  qty: number;
}

export type NewLine = Omit<CartLine, "qty">;

/** One line per product AND size: an M and an L of the same scarf are two lines. */
export const lineKey = (l: { id: string; size: string }) => `${l.id}:${l.size}`;

// Fixed in chapter 08: increment the existing line, or add a new one, never both.
export function addItem(items: CartLine[], product: NewLine, qty = 1): CartLine[] {
  const key = lineKey(product);
  const exists = items.some((i) => lineKey(i) === key);
  if (exists) {
    return items.map((i) => (lineKey(i) === key ? { ...i, qty: i.qty + qty } : i));
  }
  return [...items, { ...product, qty }];
}

export function removeItem(items: CartLine[], key: string): CartLine[] {
  return items.filter((i) => lineKey(i) !== key);
}

export function updateQty(items: CartLine[], key: string, qty: number): CartLine[] {
  if (qty < 1) return removeItem(items, key);
  return items.map((i) => (lineKey(i) === key ? { ...i, qty } : i));
}

export function countItems(items: CartLine[]): number {
  return items.reduce((n, i) => n + i.qty, 0);
}

export function cartTotal(items: CartLine[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
