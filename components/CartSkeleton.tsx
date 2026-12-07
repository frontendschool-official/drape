export function CartSkeleton() {
  return (
    <ul aria-busy="true" aria-label="Loading cart">
      {[0, 1, 2].map((i) => (
        <li key={i} className="flex min-h-[72px] animate-pulse items-center gap-4 px-4 py-2">
          <div className="size-14 rounded-card bg-surface" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-2/3 rounded bg-surface" />
            <div className="h-3 w-1/4 rounded bg-surface" />
          </div>
        </li>
      ))}
    </ul>
  );
}
