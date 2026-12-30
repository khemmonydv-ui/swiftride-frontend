import { contactInfo } from "@/lib/contactData";

const items = [
  { label: "Phone", value: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, "")}` },
  { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
  { label: "Office", value: contactInfo.address },
  { label: "Opening hours", value: contactInfo.hours },
];

export default function ContactInfo() {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-primary">Get in touch</p>
      <h2 className="mt-2 text-3xl font-bold">Contact information</h2>
      <p className="mt-3 text-text-secondary">
        Reach us any way you prefer. Include your booking reference if your question is about a trip.
      </p>

      <dl className="mt-8 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <div key={item.label} className="py-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{item.label}</dt>
            <dd className="mt-1 font-semibold text-text-primary">
              {item.href ? (
                <a href={item.href} className="hover:text-brand-primary">
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}