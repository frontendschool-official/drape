"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addItem, removeItem, updateQty, type CartLine, type NewLine } from "./cart";

interface CartState {
  items: CartLine[];
  add: (product: NewLine) => void;
  /** key = lineKey(line), i.e. "<product id>:<size>" */
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (p) => set({ items: addItem(get().items, p) }),
      remove: (key) => set({ items: removeItem(get().items, key) }),
      setQty: (key, q) => set({ items: updateQty(get().items, key, q) }),
      clear: () => set({ items: [] }),
    }),
    // v2: lines now carry image + size (Figma kit rebuild). Old v1 carts are dropped.
    { name: "drape-cart", version: 2, migrate: () => ({ items: [] }) },
  ),
);
