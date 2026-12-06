import Link from "next/link";

// Per-user data: always render on request, never at build time
export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { getUser } from "@/lib/supabase/server";
import { listOrdersForUser } from "@/lib/orders";
import { formatPrice } from "@/lib/format";

export default async function OrdersPage() {
  const user = await getUser();
  if (!user) redirect("/login?next=/orders");
  const orders = await listOrdersForUser(user.id);

  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <h1 className="mt-2 text-xl font-extrabold">Your orders</h1>
      {orders.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">No orders yet.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {orders.map((o) => (
            <li key={o.id}>
              <Link
                href={`/orders/${o.id}`}
                className="flex justify-between rounded-card bg-surface p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ink"
              >
                <span>#{o.id.slice(0, 8)}</span>
                <span className="font-bold">{formatPrice(o.total)}</span>
                <span className={o.status === "paid" ? "font-bold text-green-700" : "text-muted"}>
                  {o.status.toUpperCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
