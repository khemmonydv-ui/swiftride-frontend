import { stats } from "@/lib/homeData";

export default function StatsStrip() {
  return (
    <section className="py-20">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-6 border-t border-border pt-10 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4">
              <Icon size={32} strokeWidth={1.5} className="text-brand-primary" />
              <div>
                <p className="text-2xl font-extrabold text-brand-navy">{value}</p>
                <p className="text-xs font-medium text-text-secondary">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}