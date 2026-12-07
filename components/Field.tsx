import type { InputHTMLAttributes } from "react";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
}

// Input from the Figma "Shipping" frame: Medium 16 label, 56px #21364a field.
export function Field({ id, label, className = "", ...props }: FieldProps) {
  return (
    <div className="px-4 py-3">
      <label htmlFor={id} className="block pb-2 text-body font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        {...props}
        className={`h-14 w-full rounded-card bg-surface p-4 text-body text-white placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
      />
    </div>
  );
}
