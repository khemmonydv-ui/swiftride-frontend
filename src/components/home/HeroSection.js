import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SearchForm from "./SearchForm";

export default function HeroSection() {
  return (
    <section className="relative">
      <div className="relative min-h-[560px] overflow-hidden lg:min-h-[640px]">
        <Image
          src="/images/cambodia-swiftride-bus.png"
          alt="SwiftRide shuttle bus in Cambodia"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />

        <div className="absolute inset-0 bg-white/80 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-white via-white/75 to-transparent lg:block" />

        <div className="absolute inset-x-0 -bottom-1 h-16 rounded-t-[3rem] bg-background" />

        <div className="container-page relative z-10 flex min-h-[560px] items-center pb-28 pt-14 lg:min-h-[640px]">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-text-secondary">
              Explore Cambodia
            </p>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[60px]">
              Discover Cambodia.
              <br />
              <span className="text-brand-primary">Ride with ease.</span>
            </h1>

            <span className="mt-3 block h-1 w-40 rounded-full bg-brand-primary/70" />

            <p className="mt-6 max-w-md text-base leading-8 text-text-secondary">
              Comfortable shuttle buses, clear prices and easy booking,
              crafted for every journey you take.
            </p>

            <Link
              href="/trips"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand-primary px-7 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition hover:brightness-110"
            >
              Explore Trips
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page relative z-20 -mt-24">
        <div className="rounded-2xl border border-border bg-white p-5 shadow-[0_20px_50px_rgba(15,23,42,0.14)] sm:p-6 lg:p-7">
          <SearchForm />
        </div>
      </div>
    </section>
  );
}