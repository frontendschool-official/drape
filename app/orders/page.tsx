import Link from "next/link";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { getUser } from "@/lib/supabase/server";
import { listOrdersForUser } from "@/lib/orders";
import { formatPrice } from "@/lib/format";

// Per-user data: always render on request, never at build time
export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const user = await getUser();
  if (!user) redirect("/login?next=/orders");
  const orders = await listOrdersForUser(user.id);

  return (
    <main>
      <AppHeader title="My Orders" backHref="/profile" />
      {orders.length === 0 ? (
        <p className="mt-8 text-center text-body text-muted">No orders yet.</p>
      ) : (
        <ul>
          {orders.map((o) => (
            <li key={o.id}>
              <Link
                href={`/orders/${o.id}`}
                className="flex min-h-[72px] items-center justify-between px-4 py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>
                  <span className="block text-body font-medium">Order #{o.id.slice(0, 8)}</span>
                  <span className="block text-small text-muted">
                    {o.createdAt.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                  </span>
                </span>
                <span className="text-right">
                  <span className="block text-body">{formatPrice(o.total)}</span>
                  <span
                    className={`block text-small ${o.status === "paid" ? "text-primary" : "text-muted"}`}
                  >
                    {o.status === "paid" ? "Paid" : "Processing"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
