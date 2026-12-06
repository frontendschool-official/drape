import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { checkoutSchema } from "@/lib/validation";

// First version, as Claude wrote it in chapter 12.
// ✗ It trusts the price sent from the browser. Fixed in the next commit.
// The session check is added in chapter 13 and Stripe in chapter 14.
export async function POST(req: Request) {
  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError("BAD_REQUEST", "Invalid cart");

  const lineItems = parsed.data.items.map((i) => ({
    productId: i.id,
    price: i.price, // ✗ price from the browser
    quantity: i.qty,
  }));
  const total = lineItems.reduce((sum, l) => sum + l.price * l.quantity, 0);

  return NextResponse.json({ lineItems, total });
}
