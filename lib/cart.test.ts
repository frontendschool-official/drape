import { describe, expect, it } from "vitest";
import {
  addItem,
  cartTotal,
  countItems,
  lineKey,
  removeItem,
  updateQty,
  type NewLine,
} from "./cart";

const scarf: NewLine = {
  id: "wool-blend-scarf",
  name: "Wool Blend Scarf",
  price: 3499,
  image: "/products/wool-blend-scarf.png",
  size: "M",
};
const tote: NewLine = {
  id: "canvas-tote-bag",
  name: "Canvas Tote Bag",
  price: 1999,
  image: "/products/canvas-tote-bag.png",
  size: "M",
};

describe("cart", () => {
  it("adds a new item with qty 1", () => {
    const items = addItem([], scarf);
    expect(items).toHaveLength(1);
    expect(items[0].qty).toBe(1);
  });

  it("adding the same item twice gives qty 2, not a second line (DRP-7 regression)", () => {
    const items = addItem(addItem([], scarf), scarf);
    expect(items).toHaveLength(1);
    expect(countItems(items)).toBe(2);
  });

  it("the same product in another size is a separate line", () => {
    const items = addItem(addItem([], scarf), { ...scarf, size: "L" });
    expect(items).toHaveLength(2);
  });

  it("removes an item", () => {
    expect(removeItem(addItem([], scarf), lineKey(scarf))).toEqual([]);
  });

  it("updates quantity, and removes the line at 0", () => {
    const items = addItem([], scarf);
    expect(updateQty(items, lineKey(scarf), 3)[0].qty).toBe(3);
    expect(updateQty(items, lineKey(scarf), 0)).toEqual([]);
  });

  it("totals price × qty across lines, in cents", () => {
    const items = addItem(addItem(addItem([], scarf), scarf), tote);
    expect(cartTotal(items)).toBe(3499 * 2 + 1999);
  });

  it("an empty cart totals 0", () => {
    expect(cartTotal([])).toBe(0);
    expect(countItems([])).toBe(0);
  });
});
