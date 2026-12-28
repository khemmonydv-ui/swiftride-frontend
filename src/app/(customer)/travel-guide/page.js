import Link from "next/link";
import TravelGuideHero from "@/components/travel-guide/TravelGuideHero";
import DestinationGrid from "@/components/travel-guide/DestinationGrid";
import TravelTips from "@/components/travel-guide/TravelTips";
import { destinations } from "@/lib/destinationsData";

export const metadata = {
  title: "Travel Guide | SwiftRide",
  description: "Discover Cambodia's best destinations and plan your shuttle bus trip with SwiftRide.",
};

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold">{title}</h2>
      {text && <p className="mt-3 text-text-secondary">{text}</p>}
    </div>
  );
}

export default function TravelGuidePage() {
  const popular = destinations.filter((d) => d.popular);

  return (
    <main>
      <TravelGuideHero />

      {/* Popular destinations */}
      <section id="popular" className="scroll-mt-24 py-16 md:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Popular destinations"
            title="Where travelers go most"
            text="Our most booked destinations across Cambodia."
          />
          <div className="mt-10">
            <DestinationGrid destinations={popular} />
          </div>
        </div>
      </section>

      {/* All destinations */}
      <section className="bg-surface py-16 md:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="All destinations" title="Explore every destination" />
          <div className="mt-10">
            <DestinationGrid destinations={destinations} />
          </div>
        </div>
      </section>

      {/* Travel tips */}
      <section id="tips" className="scroll-mt-24 py-16 md:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Travel tips"
            title="Travel smarter in Cambodia"
            text="Simple advice to make your journey smooth and comfortable."
          />
          <div className="mt-10">
            <TravelTips />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 md:pb-24">
        <div className="container-page">
          <div className="rounded-3xl bg-brand-navy px-8 py-12 text-center md:px-16">
            <h2 className="text-3xl font-bold text-white!">Ready for your next trip?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Search routes, compare buses and choose your seat with SwiftRide.
            </p>
            <Link
              href="/trips"
              className="mt-6 inline-block rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Find a trip
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}