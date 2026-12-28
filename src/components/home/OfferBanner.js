import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/lib/homeData";
import PhotoOrFallback from "./PhotoOrFallback";

export default function OfferBanner() {
  return (
    <section className="pt-20">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-3xl bg-brand-navy lg:grid-cols-[1.1fr_1fr]">
          <div className="relative min-h-[260px] lg:min-h-[340px]">
            <PhotoOrFallback
              src={images.kohRong}
              alt="Koh Rong island, Cambodia"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-brand-navy/90 lg:to-brand-navy" />
          </div>

          <div className="relative z-10 flex flex-col justify-center p-8 text-white sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
              Special offer
            </p>
            {/* !text-white because globals.css sets a color on headings */}
            <h2 className="mt-3 text-3xl font-extrabold leading-tight !text-white sm:text-4xl">
              Your Next Island Escape
              <br />
              Starts Here
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
              Book early and enjoy great fares to Sihanoukville and the
              islands. Flexible bookings, comfortable seats, memories that last.
            </p>
            <Link
              href="/trips"
              className="mt-7 inline-flex w-fit items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-bold text-white transition hover:brightness-110"
            >
              Discover Trips
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}