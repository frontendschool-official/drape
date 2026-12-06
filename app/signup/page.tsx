import { Suspense } from "react";
import { Header } from "@/components/Header";
import { AuthForm } from "@/components/AuthForm";

export default function SignupPage() {
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <Suspense>
        <AuthForm mode="signup" />
      </Suspense>
    </main>
  );
}
