import { mission, vision } from "@/lib/aboutData";

export default function MissionVision() {
  return (
    <section id="mission" className="scroll-mt-24 bg-surface py-16 md:py-20">
      <div className="container-page grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">Our mission</p>
          <h3 className="mt-2 text-2xl font-bold">What we do every day</h3>
          <p className="mt-4 text-text-secondary">{mission}</p>
        </div>

        <div className="rounded-2xl border border-border bg-background p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">Our vision</p>
          <h3 className="mt-2 text-2xl font-bold">Where we are heading</h3>
          <p className="mt-4 text-text-secondary">{vision}</p>
        </div>
      </div>
    </section>
  );
}