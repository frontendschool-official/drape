import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { buttonClass } from "@/components/Button";
import { ClearCartOnSuccess } from "@/components/ClearCartOnSuccess";
import { SummaryRow } from "@/components/SummaryRow";
import { getUser } from "@/lib/supabase/server";
import { getOrderForUser, getOrderLines } from "@/lib/orders";
import { formatPrice } from "@/lib/format";
import { deliveryWindow, type ShippingMethod } from "@/lib/shipping";

// The Figma "Order Placed" frame. The status comes from the database and changes only
// when the signed Stripe webhook arrives, so this page never marks anything as paid.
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
  const lines = await getOrderLines(order.id);

  const paid = order.status === "paid";
  const a = order.shippingAddress;
  const sections = [
    {
      title: "Estimated Delivery",
      body: deliveryWindow(order.createdAt, order.shippingMethod as ShippingMethod),
    },
    {
      title: "Shipping Address",
      body: a ? `${a.name}, ${a.address}, ${a.city}, ${a.state} ${a.zip}` : "Not provided",
    },
    { title: "Payment Method", body: paid ? "Card, paid with Stripe" : "Waiting for Stripe" },
  ];

  return (
    <main>
      {checkout === "success" && <ClearCartOnSuccess />}
      <AppHeader title="Order Placed" backHref="/" />
      <h2 className="px-4 pb-3 pt-5 text-center text-heading font-bold">
        {paid ? "Thank you for your order!" : "Payment processing"}
      </h2>
      <p className="px-4 pb-3 pt-1 text-center text-body">
        {paid
          ? `Your order #${order.id.slice(0, 8)} has been placed and is on its way. You'll receive a confirmation email shortly.`
          : `Order #${order.id.slice(0, 8)} is waiting for payment confirmation. Refresh in a few seconds.`}
      </p>

      {sections.map((s) => (
        <section key={s.title}>
          <h3 className="px-4 pb-2 pt-4 text-title font-bold">{s.title}</h3>
          <p className="px-4 pb-3 pt-1 text-body">{s.body}</p>
        </section>
      ))}

      <section>
        <h3 className="px-4 pb-2 pt-4 text-title font-bold">Order Summary</h3>
        <ul>
          {lines.map((l) => (
            <li
              key={`${l.productId}:${l.size}`}
              className="flex min-h-[72px] items-center gap-4 px-4 py-2"
            >
              <Image
                src={l.image}
                alt=""
                width={56}
                height={56}
                className="size-14 rounded-card object-cover"
              />
              <div>
                <p className="text-body font-medium">
                  {l.name}
                  {l.qty > 1 && <span className="text-muted"> × {l.qty}</span>}
                </p>
                <p className="text-small text-muted">Size {l.size}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="p-4">
          <SummaryRow
            size="compact"
            label="Subtotal"
            value={formatPrice(order.total - order.shippingFee)}
          />
          <SummaryRow
            size="compact"
            label="Shipping"
            value={order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)}
          />
          <SummaryRow size="compact" label="Total" value={formatPrice(order.total)} />
        </dl>
      </section>

      <div className="flex flex-col gap-3 px-4 py-3">
        <Link href="/" className={buttonClass()}>
          Continue Shopping
        </Link>
        <Link href="/orders" className={buttonClass("secondary")}>
          View All Orders
        </Link>
      </div>
    </main>
  );
}
