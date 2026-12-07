import { AppHeader } from "@/components/AppHeader";
import { CheckoutForm } from "@/components/CheckoutForm";

export default function CheckoutPage() {
  return (
    <main>
      <AppHeader title="Shipping" backHref="/cart" />
      <CheckoutForm />
    </main>
  );
}
