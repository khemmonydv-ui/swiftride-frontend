import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DestinationGrid from "@/components/travel-guide/DestinationGrid";
import RelatedRoutes from "@/components/travel-guide/RelatedRoutes";
import { destinations, getDestination } from "@/lib/destinationsData";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return { title: "Destination not found | SwiftRide" };
  return {
    title: `${destination.name} Travel Guide | SwiftRide`,
    description: destination.description,
  };
}

export default async function DestinationDetailsPage({ params }) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const related = destinations.filter((d) => d.slug !== destination.slug).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-80 bg-brand-navy md:h-96">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-navy/90 via-brand-navy/40 to-transparent" />
        <div className="container-page relative flex h-full flex-col justify-end pb-10">
          <Link href="/travel-guide" className="text-sm font-medium text-white/80 hover:text-white">
            ← Back to Travel Guide
          </Link>
          <h1 className="mt-3 text-4xl font-extrabold text-white! md:text-5xl">{destination.name}</h1>
          <p className="mt-2 text-white/80">
            {destination.province} · {destination.tagline}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 md:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-12 lg:col-span-2">
            <div>
              <h2 className="text-2xl font-bold">About {destination.name}</h2>
              <p className="mt-4 text-text-secondary">{destination.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Popular attractions</h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {destination.attractions.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-accent" />
                    <span className="font-medium text-text-primary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Travel tips</h2>
              <ul className="mt-5 space-y-3">
                {destination.tips.map((tip) => (
                  <li key={tip} className="rounded-xl bg-surface p-4 text-text-secondary">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border-l-4 border-brand-accent bg-surface p-6">
              <h3 className="text-lg font-bold">Best time to visit</h3>
              <p className="mt-2 text-text-secondary">{destination.bestTime}</p>
            </div>

            <RelatedRoutes destinationName={destination.name} routes={destination.routes} />
          </aside>
        </div>
      </section>

      {/* More destinations */}
      <section className="bg-surface py-14 md:py-16">
        <div className="container-page">
          <h2 className="text-2xl font-bold">More destinations</h2>
          <div className="mt-8">
            <DestinationGrid destinations={related} />
          </div>
        </div>
      </section>
    </main>
  );
}