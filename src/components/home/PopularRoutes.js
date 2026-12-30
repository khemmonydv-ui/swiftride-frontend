import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
              className="group block overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image area */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <PhotoOrFallback
                  src={r.image}
                  alt={`${r.from} to ${r.to}`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800 backdrop-blur">
                  From {r.from}
                </span>
              </div>

              {/* Details area */}
              <div className="p-4">
                <p className="text-base font-bold text-gray-900">{r.to}</p>
                <p className="mt-0.5 text-xs text-gray-500">{r.note}</p>

                <div className="mt-4 flex items-center justify-between border-t border-black/5 pt-3">
                  <p className="text-sm text-gray-500">
                    from <span className="text-lg font-extrabold text-brand-primary">${r.price}</span>
                  </p>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary text-white transition group-hover:translate-x-1">
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}