import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

const styles = {
  primary: "bg-ink text-white",
  secondary: "bg-surface text-ink",
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`w-full rounded-button py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2 disabled:opacity-50 ${styles[variant]} ${className}`}
    />
  );
}
