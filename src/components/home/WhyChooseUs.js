import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CircleCheck } from "lucide-react";
import { benefits } from "@/lib/homeData";

export default function WhyChooseUs() {
  return (
    <section className="pt-20">
      <div className="container-page">
        <div className="grid items-center gap-10 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <Image
                src="/images/cambodia-swiftride-bus.png"
                alt="SwiftRide shuttle bus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[65%_center]"
              />
            </div>

            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-xl sm:right-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                <BadgeCheck size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-navy">Trusted service</p>
                <p className="text-xs text-text-secondary">50K+ happy travelers</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-brand-primary">Why choose us</p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Travel that feels easy from start to finish
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-text-secondary">
              We keep every part of your trip simple, so you can focus on
              enjoying Cambodia.
            </p>

            <ul className="mt-6 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm font-medium text-brand-navy">
                  <CircleCheck size={20} className="shrink-0 text-brand-primary" />
                  {b}
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3 text-sm font-bold text-white transition hover:brightness-125"
            >
              About SwiftRide
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}