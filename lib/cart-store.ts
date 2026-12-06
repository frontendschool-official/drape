"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addItem, removeItem, updateQty, type CartLine, type NewLine } from "./cart";

interface CartState {
  items: CartLine[];
  add: (product: NewLine) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (p) => set({ items: addItem(get().items, p) }),
      remove: (id) => set({ items: removeItem(get().items, id) }),
      setQty: (id, q) => set({ items: updateQty(get().items, id, q) }),
      clear: () => set({ items: [] }),
    }),
    { name: "drape-cart" },
  ),
);
