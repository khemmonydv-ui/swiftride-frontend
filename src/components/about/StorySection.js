import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { story } from "@/lib/aboutData";

export default function StorySection() {
  return (
    <section id="story" className="scroll-mt-24 py-16 md:py-20">
      <div className="container-page grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Our story" title="Why we started SwiftRide" />
          <div className="mt-5 space-y-4 text-text-secondary">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="relative h-72 overflow-hidden rounded-3xl bg-surface md:h-96">
          <Image
            src="/images/angkor-wat.jpg"
            alt="Angkor Wat, one of the destinations SwiftRide connects travelers to"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}