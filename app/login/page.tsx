import { Suspense } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main>
      <AppHeader title="Log In" backHref="/profile" />
      <Suspense>
        <AuthForm mode="login" />
      </Suspense>
    </main>
  );
}
