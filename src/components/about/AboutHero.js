import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="bg-brand-navy py-20 md:py-28">
      <div className="container-page">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-accent">About SwiftRide</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-white! md:text-5xl">
          Making travel across Cambodia simple, safe and comfortable
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-white/80">
          SwiftRide is a shuttle bus booking platform that connects travelers with Cambodia&apos;s best
          destinations. Book your seat online and enjoy the ride.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/trips"
            className="rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Find a trip
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}