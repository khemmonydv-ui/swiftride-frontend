export default function Loading() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="h-72 bg-brand-navy" />
      <div className="container-page">
        <div className="relative -mt-16 h-28 animate-pulse rounded-2xl bg-white shadow-sm" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className="hidden h-96 animate-pulse rounded-2xl bg-white lg:block" />
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-52 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}