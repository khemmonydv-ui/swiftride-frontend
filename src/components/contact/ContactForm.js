"use client";

import { useState } from "react";
import { subjects } from "@/lib/contactData";

const inputClass =
  "mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-text-primary placeholder:text-text-secondary/60 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20";

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-text-primary">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));

    setStatus("sending");
    try {
      // TODO: send `data` to the Spring Boot API, e.g. POST /api/contact
      console.log("Contact message:", data);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-border bg-background p-8 text-center">
        <h3 className="text-2xl font-bold">Message sent</h3>
        <p className="mt-3 text-text-secondary">
          Thank you for contacting SwiftRide. Our team will reply as soon as possible.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold transition hover:bg-surface"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-background p-6 md:p-8">
      <h2 className="text-2xl font-bold">Send us a message</h2>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input id="name" name="name" type="text" required placeholder="Your name" className={inputClass} />
        </Field>

        <Field label="Email" htmlFor="email">
          <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClass} />
        </Field>

        <Field label="Phone (optional)" htmlFor="phone">
          <input id="phone" name="phone" type="tel" placeholder="+855 ..." className={inputClass} />
        </Field>

        <Field label="Subject" htmlFor="subject">
          <select id="subject" name="subject" defaultValue={subjects[0]} className={inputClass}>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Message" htmlFor="message">
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="How can we help? Include your booking reference if you have one."
            className={inputClass}
          />
        </Field>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm font-medium text-danger">
          Something went wrong. Please try again or call us.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 w-full rounded-lg bg-brand-primary px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}