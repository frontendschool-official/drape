export interface CartLine {
  id: string;
  name: string;
  /** Whole rupees, for display only. The server re-reads prices at checkout (chapter 12). */
  price: number;
  color: string;
  qty: number;
}

export type NewLine = Omit<CartLine, "qty">;

// Fixed in chapter 08: increment the existing line, or add a new one, never both.
export function addItem(items: CartLine[], product: NewLine, qty = 1): CartLine[] {
  const exists = items.some((i) => i.id === product.id);
  if (exists) {
    return items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
  }
  return [...items, { ...product, qty }];
}

export function removeItem(items: CartLine[], id: string): CartLine[] {
  return items.filter((i) => i.id !== id);
}

export function updateQty(items: CartLine[], id: string, qty: number): CartLine[] {
  if (qty < 1) return removeItem(items, id);
  return items.map((i) => (i.id === id ? { ...i, qty } : i));
}

export function countItems(items: CartLine[]): number {
  return items.reduce((n, i) => n + i.qty, 0);
}

export function cartTotal(items: CartLine[]): number {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
