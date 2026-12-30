import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BookingHeader from "@/components/booking/BookingHeader";
import CheckoutForm from "@/components/booking/CheckoutForm";
import InvalidBooking from "@/components/booking/InvalidBooking";
import { getTripById } from "@/lib/tripsData";
import { parseSeats } from "@/lib/seats";

export default async function BookingPage({ searchParams }) {
  const params = await searchParams;
  const trip = getTripById(params?.tripId);

  if (!trip) return <InvalidBooking />;

  const date = params?.date || "";
  const { seats, valid } = parseSeats(params?.seats, trip);

  const seatsHref = `/trips/seats?${new URLSearchParams({
    tripId: String(trip.id),
    ...(date && { date }),
    ...(params?.passengers && { passengers: params.passengers }),
  }).toString()}`;

  if (!valid) {
    return (
      <InvalidBooking
        title="Please choose your seats again"
        message="One or more selected seats are not available."
        href={seatsHref}
        action="Back to seat selection"
      />
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <BookingHeader
        current={3}
        title="Passenger details"
        subtitle="Check your trip, enter the passenger names and choose how to pay."
      />

      <div className="container-page py-8">
        <Link
          href={seatsHref}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition hover:gap-3"
        >
          <ArrowLeft size={16} />
          Change seats
        </Link>

        <CheckoutForm trip={trip} date={date} seats={seats} />
      </div>
    </div>
  );
}