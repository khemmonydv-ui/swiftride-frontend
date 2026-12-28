import { steps } from "@/lib/homeData";

export default function HowItWorks() {
  return (
    <section className="pt-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand-primary">Simple & fast</p>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">How SwiftRide Works</h2>
          <p className="mt-3 text-sm leading-7 text-text-secondary">
            Book your shuttle in three easy steps, from your phone or computer.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          {/* Dashed connector line (desktop only) */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-border md:block" />

          {steps.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="relative rounded-2xl border border-border bg-white p-6 text-center shadow-sm"
            >
              <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                <Icon size={30} />
                <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-base font-bold text-brand-navy">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-text-secondary">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}