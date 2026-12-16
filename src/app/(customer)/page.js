import HeroSection from "@/components/home/HeroSection";
import FeatureStrip from "@/components/home/FeatureStrip";
import PopularRoutes from "@/components/home/PopularRoutes";
import RouteCategories from "@/components/home/RouteCategories";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import OfferBanner from "@/components/home/OfferBanner";
import Testimonials from "@/components/home/Testimonials";
import StatsStrip from "@/components/home/StatsStrip";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeatureStrip />
      <PopularRoutes />
      <RouteCategories />
      <HowItWorks />
      <WhyChooseUs />
      <OfferBanner />
      <Testimonials />
      <StatsStrip />
    </main>
  );
}