import { describe, expect, it } from "vitest";
import { priceCart } from "./pricing";
import { PRODUCTS } from "./products";

const lookup = async (id: string) => PRODUCTS.find((p) => p.id === id);

describe("priceCart", () => {
  it("uses the catalogue price, not anything from the client", async () => {
    const result = await priceCart([{ id: "linen-shirt", qty: 2 }], lookup);
    expect(result).toEqual({
      ok: true,
      lines: [{ productId: "linen-shirt", name: "Linen Shirt", price: 1899, qty: 2 }],
      total: 3798,
    });
  });

  it("ignores extra fields like a client-sent price", async () => {
    const fromClient = [{ id: "canvas-tote", qty: 1, price: 1 }];
    const items: { id: string; qty: number }[] = fromClient;
    const result = await priceCart(items, lookup);
    expect(result.ok && result.total).toBe(999);
  });

  it("rejects unknown products", async () => {
    expect(await priceCart([{ id: "nope", qty: 1 }], lookup)).toEqual({
      ok: false,
      unknownId: "nope",
    });
  });
});
