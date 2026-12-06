"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { Button } from "./Button";

interface AuthFormProps {
  mode: "login" | "signup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const next = useSearchParams().get("next") ?? "/";
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const supabase = createSupabaseBrowser();
    const { error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (error) return setError(error.message);
    if (mode === "signup") return setMessage("Check your email to confirm your account.");
    router.push(next.startsWith("/") ? next : "/");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8">
      <h1 className="text-2xl font-extrabold">
        {mode === "login" ? "Welcome back" : "Create your account"}
      </h1>
      <p className="text-xs text-muted">
        {mode === "login" ? "Log in to continue to checkout" : "It takes less than a minute"}
      </p>
      {(["email", "password"] as const).map((f) => (
        <div key={f} className="mt-4">
          <label htmlFor={f} className="text-xs text-muted">
            {f === "email" ? "Email" : "Password"}
          </label>
          <input
            id={f}
            name={f}
            type={f}
            required
            minLength={f === "password" ? 8 : undefined}
            autoComplete={
              f === "email" ? "email" : mode === "login" ? "current-password" : "new-password"
            }
            className="mt-1 w-full rounded-card bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ink"
          />
        </div>
      ))}
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="mt-3 text-sm text-green-700">
          {message}
        </p>
      )}
      <div className="mt-6">
        <Button type="submit" disabled={busy}>
          {mode === "login" ? "Log in" : "Create account"}
        </Button>
      </div>
      <p className="mt-4 text-center text-xs text-muted">
        {mode === "login" ? (
          <>
            New here?{" "}
            <Link
              href={`/signup?next=${encodeURIComponent(next)}`}
              className="font-bold text-ink underline"
            >
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link
              href={`/login?next=${encodeURIComponent(next)}`}
              className="font-bold text-ink underline"
            >
              Log in
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
