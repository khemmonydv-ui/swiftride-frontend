import SectionHeading from "./SectionHeading";
import { whyChoose } from "@/lib/aboutData";

export default function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why choose SwiftRide"
          title="Travel with confidence"
          text="Everything you need for a smooth journey, from booking to arrival."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, index) => (
            <div key={item.title} className="rounded-2xl border border-border bg-background p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-sm font-bold text-brand-primary">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}