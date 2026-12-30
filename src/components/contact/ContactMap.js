import { contactInfo } from "@/lib/contactData";

export default function ContactMap() {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(contactInfo.mapQuery)}&output=embed`;

  return (
    <section className="pb-16 md:pb-24">
      <div className="container-page">
        <div className="h-80 overflow-hidden rounded-2xl bg-surface md:h-96">
          <iframe
            src={src}
            title="SwiftRide office location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}