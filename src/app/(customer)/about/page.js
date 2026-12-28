import Link from "next/link";
import AboutHero from "@/components/about/AboutHero";
import StorySection from "@/components/about/StorySection";
import MissionVision from "@/components/about/MissionVision";
import WhyChooseUs from "@/components/about/WhyChooseUs";

export const metadata = {
  title: "About Us | SwiftRide",
  description:
    "Learn about SwiftRide, our story, mission and vision, and our commitment to safe and comfortable shuttle bus travel in Cambodia.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <StorySection />
      <MissionVision />
      <WhyChooseUs />

      {/* CTA */}
      <section className="pb-16 md:pb-24">
        <div className="container-page">
          <div className="rounded-3xl bg-brand-navy px-8 py-12 text-center md:px-16">
            <h2 className="text-3xl font-bold text-white!">Ready to ride with SwiftRide?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Search routes, choose your seat and book your next trip in minutes.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/trips"
                className="rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Find a trip
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}