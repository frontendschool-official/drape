import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const styles: Record<Variant, string> = {
  primary: "bg-primary",
  secondary: "bg-surface",
};

/** Classes for a button-looking link (Next <Link>), so links and buttons stay identical. */
export function buttonClass(variant: Variant = "primary", className = "") {
  return `flex h-12 w-full items-center justify-center rounded-button px-5 text-body font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-50 ${styles[variant]} ${className}`;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return <button {...props} className={buttonClass(variant, className)} />;
}
