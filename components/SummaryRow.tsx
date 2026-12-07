interface SummaryRowProps {
  label: string;
  value: string;
  testId?: string;
  /** "row" = 56px cart rows, "compact" = muted 14px rows (Order Placed) */
  size?: "row" | "compact";
}

export function SummaryRow({ label, value, testId, size = "row" }: SummaryRowProps) {
  return size === "row" ? (
    <div className="flex h-14 items-center justify-between px-4 text-body">
      <dt>{label}</dt>
      <dd data-testid={testId}>{value}</dd>
    </div>
  ) : (
    <div className="flex justify-between py-2 text-small">
      <dt className="text-muted">{label}</dt>
      <dd data-testid={testId}>{value}</dd>
    </div>
  );
}
