import { features } from "@/lib/homeData";

export default function FeatureStrip() {
  return (
    <section className="pt-10">
      <div className="container-page">
        <div className="grid gap-6 rounded-2xl border border-border bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="text-sm font-bold text-brand-navy">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-text-secondary">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}