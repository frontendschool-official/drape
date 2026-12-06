import { Header } from "@/components/Header";
import { CartEmpty } from "@/components/CartEmpty";

// The cart store (chapter 08) fills this page with real items
export default function CartPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <h1 className="mt-2 text-xl font-extrabold">Your cart</h1>
      <CartEmpty />
    </main>
  );
}
