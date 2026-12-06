import { Header } from "@/components/Header";
import { CartView } from "@/components/CartView";

export default function CartPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <h1 className="mt-2 text-xl font-extrabold">Your cart</h1>
      <CartView />
    </main>
  );
}
