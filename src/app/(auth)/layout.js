import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, TicketCheck } from "lucide-react";
import Logo from "@/components/common/Logo";

export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* LEFT: Bus image panel */}
      <aside className="relative hidden flex-col justify-center overflow-hidden bg-brand-navy p-12 text-white lg:flex">
        <Image
          src="/images/bus1.webp"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="50vw"
          className="object-cover"
          style={{ objectPosition: "60% 50%" }}
        />

        {/* Dark gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-brand-navy/85 via-brand-navy/45 to-brand-navy/90"
        />

        {/* Message */}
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
      </aside>

      {/* RIGHT: Authentication form */}
      <main className="flex flex-col justify-center bg-white px-6 py-10 sm:px-12">
        <div className="mx-auto w-full max-w-[404px]">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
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