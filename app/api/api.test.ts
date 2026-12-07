import { beforeEach, describe, expect, it, vi } from "vitest";

// Mock the server-only modules so the routes can run in Vitest
const getUser = vi.fn();
const listOrdersForUser = vi.fn();
const createPendingOrder = vi.fn();
const attachStripeSession = vi.fn();
const markOrderPaid = vi.fn();
const sessionsCreate = vi.fn();
const constructEvent = vi.fn();

vi.mock("@/lib/supabase/server", () => ({ getUser: () => getUser() }));
vi.mock("@/lib/catalog", async () => {
  const { PRODUCTS } = await import("@/lib/products");
  return { findProduct: async (id: string) => PRODUCTS.find((p) => p.id === id) };
});
vi.mock("@/lib/orders", () => ({
  listOrdersForUser: (id: string) => listOrdersForUser(id),
  createPendingOrder: (...a: unknown[]) => createPendingOrder(...a),
  attachStripeSession: (...a: unknown[]) => attachStripeSession(...a),
  markOrderPaid: (...a: unknown[]) => markOrderPaid(...a),
}));
vi.mock("@/lib/stripe", () => ({
  getStripe: () => ({
    checkout: { sessions: { create: sessionsCreate } },
    webhooks: { constructEvent },
  }),
}));

const { POST: checkout } = await import("./checkout/route");
const { GET: listOrders } = await import("./orders/route");
const { POST: webhook } = await import("./webhooks/stripe/route");

const shipping = {
  method: "express",
  address: {
    name: "Test User",
    address: "123 Elm Street",
    city: "Springfield",
    state: "IL",
    zip: "62704",
    phone: "5550100",
  },
};

const json = (body: unknown) =>
  new Request("http://localhost/api/checkout", { method: "POST", body: JSON.stringify(body) });

beforeEach(() => {
  vi.clearAllMocks();
  process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
  createPendingOrder.mockResolvedValue({ id: "order-1" });
  sessionsCreate.mockResolvedValue({ id: "cs_test_1", url: "https://checkout.stripe.com/test" });
});

describe("POST /api/checkout", () => {
  it("logged out → 401", async () => {
    getUser.mockResolvedValue(null);
    const res = await checkout(
      json({ items: [{ id: "wool-blend-scarf", size: "M", qty: 1 }], shipping }),
    );
    expect(res.status).toBe(401);
    expect((await res.json()).error.code).toBe("UNAUTHORIZED");
  });

  it("bad input → 400 in the shared error format", async () => {
    getUser.mockResolvedValue({ id: "u1" });
    const res = await checkout(json({ items: [], shipping }));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: { code: "BAD_REQUEST", message: "Invalid cart" } });
  });

  it("uses the DB price and the server's shipping fee, not the client's", async () => {
    getUser.mockResolvedValue({ id: "u1", email: "a@b.co" });
    const res = await checkout(
      json({
        items: [{ id: "wool-blend-scarf", size: "M", qty: 2, price: 1 }],
        shipping: { ...shipping, fee: 0 },
      }),
    );
    expect(res.status).toBe(200);
    // 2 × $34.99 + $10.00 express shipping, in cents
    expect(createPendingOrder).toHaveBeenCalledWith(
      "u1",
      expect.any(Array),
      7998,
      expect.objectContaining({ method: "express", fee: 1000 }),
    );
    const args = sessionsCreate.mock.calls[0][0];
    expect(args.line_items[0].price_data).toMatchObject({ currency: "usd", unit_amount: 3499 });
    expect(args.shipping_options[0].shipping_rate_data.fixed_amount.amount).toBe(1000);
  });

  it("missing shipping address → 400", async () => {
    getUser.mockResolvedValue({ id: "u1" });
    const res = await checkout(json({ items: [{ id: "wool-blend-scarf", size: "M", qty: 1 }] }));
    expect(res.status).toBe(400);
  });
});

describe("GET /api/orders", () => {
  it("logged out → 401", async () => {
    getUser.mockResolvedValue(null);
    expect((await listOrders()).status).toBe(401);
  });

  it("returns only the session user's orders", async () => {
    getUser.mockResolvedValue({ id: "me" });
    listOrdersForUser.mockResolvedValue([]);
    await listOrders();
    expect(listOrdersForUser).toHaveBeenCalledWith("me");
  });
});

describe("POST /api/webhooks/stripe", () => {
  it("bad signature → 400 and nothing is marked paid", async () => {
    constructEvent.mockImplementation(() => {
      throw new Error("bad sig");
    });
    const req = new Request("http://localhost/api/webhooks/stripe", {
      method: "POST",
      headers: { "stripe-signature": "t=1,v1=fake" },
      body: "{}",
    });
    const res = await webhook(req);
    expect(res.status).toBe(400);
    expect(markOrderPaid).not.toHaveBeenCalled();
  });

  it("checkout.session.completed → marks the order paid", async () => {
    constructEvent.mockReturnValue({
      type: "checkout.session.completed",
      data: {
        object: { id: "cs_test_1", payment_status: "paid", metadata: { orderId: "order-1" } },
      },
    });
    const req = new Request("http://localhost/api/webhooks/stripe", {
      method: "POST",
      headers: { "stripe-signature": "t=1,v1=ok" },
      body: "{}",
    });
    expect((await webhook(req)).status).toBe(200);
    expect(markOrderPaid).toHaveBeenCalledWith("order-1", "cs_test_1");
  });
});
