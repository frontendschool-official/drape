import { Suspense } from "react";
import { AppHeader } from "@/components/AppHeader";
import { AuthForm } from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <main>
      <AppHeader title="Create Account" backHref="/profile" />
      <Suspense>
        <AuthForm mode="signup" />
      </Suspense>
    </main>
  );
}
