import SectionHeading from "@/components/about/SectionHeading";
import { faqs } from "@/lib/contactData";

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 bg-surface py-16 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-3">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          text="Quick answers to the questions we hear most."
        />

        <div className="divide-y divide-border border-y border-border lg:col-span-2">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-text-primary [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="text-2xl leading-none text-brand-primary transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-text-secondary">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}