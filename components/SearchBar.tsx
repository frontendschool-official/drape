export function SearchBar() {
  return (
    <form role="search" action="/" className="mt-2">
      <label htmlFor="q" className="sr-only">
        Search products
      </label>
      <input
        id="q"
        name="q"
        type="search"
        placeholder="Search"
        className="w-full rounded-card bg-surface px-4 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-ink"
      />
    </form>
  );
}
