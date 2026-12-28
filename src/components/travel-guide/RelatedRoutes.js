import Link from "next/link";

export default function RelatedRoutes({ destinationName, routes }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-6">
      <h3 className="text-lg font-bold">Bus routes to {destinationName}</h3>

      <div className="mt-5 space-y-5">
        {routes.map((route) => (
          <div
            key={`${route.from}-${route.to}`}
            className="border-b border-border pb-5 last:border-0 last:pb-0"
          >
            <p className="font-semibold text-text-primary">
              {route.from} → {route.to}
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              {route.duration} · from ${route.priceFrom}
            </p>
            <Link
              href={`/trips?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}`}
              className="mt-3 inline-block rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Find trips
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}