import Link from "next/link";

export default function TravelGuideHero() {
  return (
    <section className="bg-brand-navy py-20 md:py-28">
      <div className="container-page">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-accent">Travel Guide</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-white! md:text-5xl">
          Discover Cambodia, one destination at a time
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/80">
          Temples, beaches, highlands and riverside towns. Read the guide, pick your destination and book your
          shuttle bus in a few clicks.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/trips"
            className="rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Find a trip
          </Link>
          <a
            href="#popular"
            className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Popular destinations
          </a>
        </div>
      </div>
    </section>
  );
}