import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { checkoutSchema } from "@/lib/validation";
import { priceCart } from "@/lib/pricing";
import { findProduct } from "@/lib/catalog";
import { getUser } from "@/lib/supabase/server";

// Stripe is added in chapter 14.
export async function POST(req: Request) {
  // Protected route: check the session first (api-conventions skill)
  const user = await getUser();
  if (!user) return apiError("UNAUTHORIZED", "Log in to check out");

  const parsed = checkoutSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return apiError("BAD_REQUEST", "Invalid cart");

  const priced = await priceCart(parsed.data.items, findProduct);
  if (!priced.ok) return apiError("BAD_REQUEST", `Unknown product: ${priced.unknownId}`);

  return NextResponse.json({ lines: priced.lines, total: priced.total });
}
