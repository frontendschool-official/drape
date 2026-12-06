import { NextResponse } from "next/server";
import { apiError } from "@/lib/api";
import { getUser } from "@/lib/supabase/server";
import { listOrdersForUser } from "@/lib/orders";

// GET /api/orders: only ever the logged-in user's orders (rule from the chapter 10 plan).
// The user id comes from the session; any ?userId= in the URL is ignored.
export async function GET() {
  const user = await getUser();
  if (!user) return apiError("UNAUTHORIZED", "Log in to see your orders");
  return NextResponse.json({ orders: await listOrdersForUser(user.id) });
}
