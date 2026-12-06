import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { checkoutSchema } from "@/lib/validation";
import { priceCart } from "@/lib/pricing";
import { findProduct } from "@/lib/catalog";

// Fixed in chapter 12: every price is read from the database via lib/pricing.ts.
// The session check is added in chapter 13 and Stripe in chapter 14.
export async function POST(req: Request) {
  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError("BAD_REQUEST", "Invalid cart");

  const priced = await priceCart(parsed.data.items, findProduct);
  if (!priced.ok) return apiError("BAD_REQUEST", `Unknown product: ${priced.unknownId}`);

  return NextResponse.json({ lines: priced.lines, total: priced.total });
}
