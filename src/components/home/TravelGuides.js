import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/lib/homeData";
import PhotoOrFallback from "./PhotoOrFallback";

export default function TravelGuides() {
  return (
    <section className="pt-16">
      <div className="container-page">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-black/5 bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_1.7fr] lg:gap-10 lg:p-10">
          {/* Left: text */}
          <div>
            <p className="text-sm font-semibold text-brand-primary">Need inspiration?</p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Travel Stories & Guides
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-text-secondary">
              Get travel tips, destination ideas and stories from across
              Cambodia to plan your next ride.
            </p>
            <Link
              href="/travel-guide"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-125"
            >
              Read Travel Stories
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right: two guide cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {guides.slice(0, 2).map((g) => (
              <Link
                key={g.title}
                href="/travel-guide"
                className="group block overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <PhotoOrFallback
                    src={g.image}
                    alt={g.title}
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-brand-navy">{g.title}</h3>
                  <p className="mt-1 text-xs text-text-secondary">{g.read}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}