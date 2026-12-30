import { Check } from "lucide-react";

const steps = ["Search trips", "Select seats", "Passenger details", "Confirmation"];

export default function BookingHeader({
  title,
  subtitle,
  current,
  spaceBelow = "pb-12",
}) {
  return (
    <section className={`bg-brand-navy pt-32 ${spaceBelow}`}>
      <div className="container-page">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
          SwiftRide · Travel Cambodia
        </p>
        <h1 className="mt-3 text-3xl font-extrabold !text-white sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">
            {subtitle}
          </p>
        )}

        <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3 text-xs font-semibold">
          {steps.map((label, i) => {
            const n = i + 1;
            const done = n < current;
            const active = n === current;
            return (
              <li key={label} className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                    done
                      ? "bg-brand-primary text-white"
                      : active
                        ? "bg-white text-brand-navy"
                        : "bg-white/15 text-white/70"
                  }`}
                >
                  {done ? <Check size={14} /> : n}
                </span>
                <span className={active ? "text-white" : "text-white/70"}>
                  {label}
                </span>
                {n < steps.length && (
                  <span className="hidden h-px w-8 bg-white/25 sm:block" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}