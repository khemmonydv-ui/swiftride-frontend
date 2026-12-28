import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Star, TicketCheck } from "lucide-react";
import Logo from "@/components/common/Logo";

const riders = ["AM", "RK", "JS"];

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT: Bus image panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand-navy p-12 text-white lg:flex">
        <Image
          src="/images/bus1.webp"
          alt="View of the road from inside a SwiftRide shuttle bus"
          fill
          priority
          sizes="50vw"
          className="object-cover"
          style={{ objectPosition: "60% 50%" }}
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-brand-navy/85 via-brand-navy/45 to-brand-navy/90" />

        {/* Logo */}
        <div className="relative z-10">
          <Logo dark />
        </div>

        {/* Hero content */}
        <div className="relative z-10">
          <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-brand-accent backdrop-blur">
            <TicketCheck size={28} />
          </span>

          <h2 className="max-w-md text-[44px] font-extrabold leading-[1.15] !text-white">
            Every great journey starts with a simple booking.
          </h2>

          <p className="mt-5 max-w-sm text-lg text-white/85">
            Join thousands of travelers who choose a smoother way to move.
          </p>
        </div>

        {/* Trust information */}
        <div className="relative z-10 flex items-center gap-4">
          <div className="flex -space-x-3">
            {riders.map((r) => (
              <span
                key={r}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-xs font-bold ring-2 ring-white/80"
              >
                {r}
              </span>
            ))}
          </div>

          <div>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="fill-brand-accent text-brand-accent"
                />
              ))}
            </div>

            <p className="text-xs text-white/80">
              Trusted by 25,000+ riders
            </p>
          </div>
        </div>
      </aside>

      {/* RIGHT: Authentication form */}
      <main className="flex flex-col justify-center bg-white px-6 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-[404px]">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:underline"
          >
            <ArrowLeft size={16} />
            Back home
          </Link>

          {children}
        </div>
      </main>
    </div>
  );
}
