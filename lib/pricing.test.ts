import { describe, expect, it } from "vitest";
import { priceCart } from "./pricing";
import { PRODUCTS } from "./products";
import { formatPrice } from "./format";

const lookup = async (id: string) => PRODUCTS.find((p) => p.id === id);

describe("priceCart", () => {
  it("uses the catalogue price, not anything from the client", async () => {
    const result = await priceCart([{ id: "wool-blend-scarf", size: "M", qty: 2 }], lookup);
    expect(result).toEqual({
      ok: true,
      lines: [
        { productId: "wool-blend-scarf", name: "Wool Blend Scarf", size: "M", price: 3499, qty: 2 },
      ],
      total: 6998,
    });
  });

  it("ignores extra fields like a client-sent price", async () => {
    const fromClient = [{ id: "canvas-tote-bag", size: "M", qty: 1, price: 1 }];
    const items: { id: string; size: string; qty: number }[] = fromClient;
    const result = await priceCart(items, lookup);
    expect(result.ok && result.total).toBe(1999);
  });

  it("merges the same product and size sent twice", async () => {
    const line = { id: "canvas-tote-bag", size: "M", qty: 1 };
    const result = await priceCart([line, line], lookup);
    expect(result.ok && result.lines).toHaveLength(1);
    expect(result.ok && result.total).toBe(3998);
  });

  it("rejects unknown products", async () => {
    expect(await priceCart([{ id: "nope", size: "M", qty: 1 }], lookup)).toEqual({
      ok: false,
      unknownId: "nope",
    });
  });
});

describe("formatPrice", () => {
  it("formats cents as US dollars, like the Figma kit", () => {
    expect(formatPrice(4999)).toBe("$49.99");
    expect(formatPrice(13500)).toBe("$135.00");
  });
});
