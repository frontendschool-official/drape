import { describe, expect, it } from "vitest";
import { addItem, cartTotal, countItems, removeItem, updateQty, type NewLine } from "./cart";

const shirt: NewLine = { id: "linen-shirt", name: "Linen Shirt", price: 1899, color: "#C9B8A6" };
const tote: NewLine = { id: "canvas-tote", name: "Canvas Tote", price: 999, color: "#A8B59A" };

describe("cart", () => {
  it("adds a new item with qty 1", () => {
    const items = addItem([], shirt);
    expect(items).toHaveLength(1);
    expect(items[0].qty).toBe(1);
  });

  it("adding the same item twice gives qty 2, not a second line (DRP-7 regression)", () => {
    const items = addItem(addItem([], shirt), shirt);
    expect(items).toHaveLength(1);
    expect(countItems(items)).toBe(2);
  });

  it("removes an item", () => {
    expect(removeItem(addItem([], shirt), shirt.id)).toEqual([]);
  });

  it("updates quantity, and removes the line at 0", () => {
    const items = addItem([], shirt);
    expect(updateQty(items, shirt.id, 3)[0].qty).toBe(3);
    expect(updateQty(items, shirt.id, 0)).toEqual([]);
  });

  it("totals price × qty across lines", () => {
    const items = addItem(addItem(addItem([], shirt), shirt), tote);
    expect(cartTotal(items)).toBe(1899 * 2 + 999);
  });

  it("an empty cart totals 0", () => {
    expect(cartTotal([])).toBe(0);
    expect(countItems([])).toBe(0);
  });
});
