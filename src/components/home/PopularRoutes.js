import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { routes } from "@/lib/homeData";
import PhotoOrFallback from "./PhotoOrFallback";

export default function PopularRoutes() {
  return (
    <section className="pt-16">
      <div className="container-page">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-brand-primary">Where to next?</p>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Popular Routes</h2>
          </div>
          <Link
            href="/trips"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition hover:gap-3"
          >
            View all routes
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => (
            <Link
              key={r.to}
              href={`/trips?origin=${encodeURIComponent(r.from)}&destination=${encodeURIComponent(r.to)}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-surface shadow-sm"
            >
              <PhotoOrFallback
                src={r.image}
                alt={`${r.from} to ${r.to}`}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs font-bold text-white backdrop-blur">
                <Star size={12} className="fill-yellow-400 text-yellow-400" />
                {r.rating}
              </span>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                <div>
                  <p className="text-base font-bold">{r.to}</p>
                  <p className="text-xs text-white/80">{r.note}</p>
                </div>
                <p className="text-lg font-extrabold">${r.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}