import { notFound, redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { ClearCartOnSuccess } from "@/components/ClearCartOnSuccess";
import { getUser } from "@/lib/supabase/server";
import { getOrderForUser } from "@/lib/orders";
import { formatPrice } from "@/lib/format";

// Shows the order status from the database. The status changes only when the
// signed Stripe webhook arrives, so this page never marks anything as paid.
export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { id } = await params;
  const { checkout } = await searchParams;
  const user = await getUser();
  if (!user) redirect(`/login?next=/orders/${id}`);
  const order = await getOrderForUser(id, user.id);
  if (!order) notFound();

  const paid = order.status === "paid";
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      {checkout === "success" && <ClearCartOnSuccess />}
      <div
        aria-hidden
        className={`mx-auto mt-12 flex h-24 w-24 items-center justify-center rounded-full text-5xl font-extrabold ${
          paid ? "bg-green-100 text-green-700" : "bg-surface text-muted"
        }`}
      >
        {paid ? "✓" : "…"}
      </div>
      <h1 className="mt-4 text-center text-2xl font-extrabold">
        {paid ? "Order paid" : "Payment processing"}
      </h1>
      <p className="text-center text-xs text-muted">Order #{order.id.slice(0, 8)}</p>
      <dl className="mt-6 space-y-2 text-sm">
        <div className="flex justify-between rounded-card bg-surface p-3">
          <dt>Total</dt>
          <dd className="font-bold">{formatPrice(order.total)}</dd>
        </div>
        <div className="flex justify-between rounded-card bg-surface p-3">
          <dt>Status</dt>
          <dd className={paid ? "font-bold text-green-700" : "text-muted"}>
            {order.status.toUpperCase()}
          </dd>
        </div>
      </dl>
      {!paid && <p className="mt-4 text-center text-xs text-muted">Refresh in a few seconds.</p>}
    </main>
  );
}
