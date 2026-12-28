import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/homeData";

export default function Testimonials() {
  return (
    <section className="pt-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-brand-primary">Passenger stories</p>
          <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Loved by travelers</h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <Quote size={28} className="absolute right-5 top-5 text-brand-primary/15" />

              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="mt-4 text-sm leading-7 text-text-secondary">
                “{t.quote}”
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-bold text-brand-primary">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-navy">{t.name}</p>
                  <p className="text-xs text-text-secondary">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}