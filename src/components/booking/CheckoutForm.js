"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock } from "lucide-react";
import BookingSummary from "./BookingSummary";
import PaymentMethod from "./PaymentMethod";

const inputClass =
  "mt-2 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm font-medium text-brand-navy outline-none transition placeholder:text-text-secondary/60 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15";
const labelClass =
  "text-[11px] font-bold uppercase tracking-wider text-text-secondary";

function makeCode() {
  return "SR" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function CheckoutForm({ trip, date, seats }) {
  const router = useRouter();
  const [method, setMethod] = useState("khqr");
  const total = trip.price * seats.length;

  function handleSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    // Demo: carry the booking in the URL. Later, POST it to Spring Boot
    // and redirect with the booking id from the response instead.
    const params = new URLSearchParams({
      code: makeCode(),
      tripId: String(trip.id),
      seats: seats.join(","),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      payment: method,
    });
    if (date) params.set("date", date);
    seats.forEach((_, i) =>
      params.append("passenger", String(fd.get(`passenger-${i}`) || ""))
    );

    router.push(`/booking/confirmation?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start"
    >
      <div className="space-y-6">
        {/* Passengers */}
        <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Passenger details
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            Enter the name exactly as it appears on the passenger's ID.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {seats.map((seat, i) => (
              <div key={seat}>
                <label htmlFor={`passenger-${i}`} className={labelClass}>
                  Passenger {i + 1} · Seat {seat}
                </label>
                <input
                  id={`passenger-${i}`}
                  name={`passenger-${i}`}
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="Full name"
                  className={inputClass}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Contact details
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            We will send your ticket and any trip updates here.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="012 345 678"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Payment */}
        <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Payment method
          </h2>
          <div className="mt-5">
            <PaymentMethod value={method} onChange={setMethod} />
          </div>
        </section>
      </div>

      <BookingSummary trip={trip} date={date} seats={seats}>
        <label className="mb-4 flex items-start gap-3 text-xs leading-5 text-text-secondary">
          <input
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded accent-brand-primary"
          />
          I agree to the booking terms and the cancellation policy.
        </label>
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
        >
          <Lock size={16} />
          Confirm booking · ${total.toFixed(2)}
          <ArrowRight size={16} />
        </button>
        <p className="mt-3 text-center text-xs text-text-secondary">
          Demo only. No real payment is taken.
        </p>
      </BookingSummary>
    </form>
  );
}