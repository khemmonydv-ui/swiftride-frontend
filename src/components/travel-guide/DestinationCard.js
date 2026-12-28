import Image from "next/image";
import Link from "next/link";

export default function DestinationCard({ destination }) {
  return (
    <Link
      href={`/travel-guide/${destination.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-52 bg-surface">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-primary">
          {destination.province}
        </p>
        <h3 className="mt-1 text-xl font-bold">{destination.name}</h3>
        <p className="mt-1 text-sm text-text-secondary">{destination.tagline}</p>
        <span className="mt-4 text-sm font-semibold text-brand-primary">Explore guide →</span>
      </div>
    </Link>
  );
}