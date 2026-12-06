export function CartSkeleton() {
  return (
    <ul aria-busy="true" aria-label="Loading cart" className="mt-4 space-y-3">
      {[0, 1].map((i) => (
        <li key={i} className="flex animate-pulse gap-3">
          <div className="h-20 w-16 rounded-card bg-surface" />
          <div className="flex-1 space-y-2 py-2">
            <div className="h-3 w-2/3 rounded bg-surface" />
            <div className="h-3 w-1/3 rounded bg-surface" />
          </div>
        </li>
      ))}
    </ul>
  );
}
