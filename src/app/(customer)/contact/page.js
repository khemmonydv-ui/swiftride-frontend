import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";
import FaqSection from "@/components/contact/FaqSection";

export const metadata = {
  title: "Contact Us | SwiftRide",
  description: "Contact the SwiftRide team for help with trips, bookings and refunds.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <ContactInfo />
          </div>
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>

      <ContactMap />
      <FaqSection />
    </main>
  );
}