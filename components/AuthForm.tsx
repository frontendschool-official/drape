"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase/client";
import { Button } from "./Button";
import { Field } from "./Field";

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
    <form onSubmit={onSubmit} className="pt-4">
      <h2 className="px-4 pb-1 text-heading font-bold">
        {mode === "login" ? "Welcome back" : "Create your account"}
      </h2>
      <p className="px-4 text-small text-muted">
        {mode === "login" ? "Log in to continue to checkout" : "It takes less than a minute"}
      </p>
      <Field
        id="email"
        label="Email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        required
      />
      <Field
        id="password"
        label="Password"
        type="password"
        placeholder="At least 8 characters"
        autoComplete={mode === "login" ? "current-password" : "new-password"}
        minLength={8}
        required
      />
      {error && (
        <p role="alert" className="px-4 text-small text-red-400">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="px-4 text-small text-primary">
          {message}
        </p>
      )}
      <div className="px-4 py-3">
        <Button type="submit" disabled={busy}>
          {mode === "login" ? "Log in" : "Create account"}
        </Button>
      </div>
      <p className="px-4 text-center text-small text-muted">
        {mode === "login" ? "New here? " : "Already have an account? "}
        <Link
          href={`/${mode === "login" ? "signup" : "login"}?next=${encodeURIComponent(next)}`}
          className="font-bold text-white underline"
        >
          {mode === "login" ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
