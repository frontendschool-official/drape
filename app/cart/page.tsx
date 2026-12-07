import { AppHeader } from "@/components/AppHeader";
import { CartView } from "@/components/CartView";

export default function CartPage() {
  return (
    <main className="flex min-h-[calc(100dvh-6rem)] flex-col">
      <AppHeader title="Cart" backHref="/" />
      <CartView />
    </main>
  );
}
