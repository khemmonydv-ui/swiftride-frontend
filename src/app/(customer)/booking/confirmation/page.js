import Link from "next/link";
import { CircleCheck } from "lucide-react";
import BookingHeader from "@/components/booking/BookingHeader";
import BookingSummary from "@/components/booking/BookingSummary";
import InvalidBooking from "@/components/booking/InvalidBooking";
import { paymentOptions } from "@/components/booking/PaymentMethod";
import { getTripById } from "@/lib/tripsData";
import { parseSeats } from "@/lib/seats";

export default async function ConfirmationPage({ searchParams }) {
  const params = await searchParams;
  const trip = getTripById(params?.tripId);
  const code = params?.code || "";

  if (!trip || !code) {
    return (
      <InvalidBooking
        title="Booking not found"
        message="We couldn't find this booking. Please start a new search."
      />
    );
  }

  const date = params?.date || "";
  const { seats } = parseSeats(params?.seats, trip);
  const passengerNames = [].concat(params?.passenger ?? []);
  const payment =
    paymentOptions.find((o) => o.value === params?.payment)?.label ||
    "Not specified";

  return (
    <div className="min-h-screen bg-background pb-20">
      <BookingHeader
        current={4}
        title="Booking confirmed"
        subtitle="Your seats are reserved. Keep your booking code for boarding."
      />

      <div className="container-page grid gap-8 py-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
              <CircleCheck size={30} />
            </span>
            <h2 className="mt-4 text-xl font-extrabold text-brand-navy">
              Thank you for booking with SwiftRide
            </h2>
            <p className="mt-1 text-sm text-text-secondary">Booking code</p>
            <p className="mt-1 rounded-xl border border-dashed border-brand-primary/40 bg-brand-primary/5 px-6 py-2 text-2xl font-extrabold tracking-widest text-brand-primary">
              {code}
            </p>
          </div>

          <dl className="mt-8 divide-y divide-black/5 text-sm">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-text-secondary">Passengers</dt>
              <dd className="text-right font-semibold text-brand-navy">
                {passengerNames.length > 0
                  ? passengerNames.map((n, i) => (
                      <span key={i} className="block">
                        {n}
                        {seats[i] ? ` · Seat ${seats[i]}` : ""}
                      </span>
                    ))
                  : "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-text-secondary">Phone</dt>
              <dd className="font-semibold text-brand-navy">
                {params?.phone || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-text-secondary">Email</dt>
              <dd className="font-semibold text-brand-navy">
                {params?.email || "—"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-text-secondary">Payment</dt>
              <dd className="font-semibold text-brand-navy">{payment}</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/my-bookings"
              className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              View my bookings
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-black/10 px-6 py-3 text-sm font-semibold text-brand-navy transition hover:bg-surface"
            >
              Back to home
            </Link>
          </div>

          <p className="mt-6 text-center text-xs text-text-secondary">
            Demo only. This booking is not saved until the SwiftRide backend is
            connected.
          </p>
        </section>

        <BookingSummary trip={trip} date={date} seats={seats} />
      </div>
    </div>
  );
}