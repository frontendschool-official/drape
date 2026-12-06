import { Header } from "@/components/Header";
import { CheckoutForm } from "@/components/CheckoutForm";

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <h1 className="mt-2 text-xl font-extrabold">Checkout</h1>
      <CheckoutForm />
    </main>
  );
}
