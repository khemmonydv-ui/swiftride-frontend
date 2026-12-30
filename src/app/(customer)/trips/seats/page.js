import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BookingHeader from "@/components/booking/BookingHeader";
import InvalidBooking from "@/components/booking/InvalidBooking";
import SeatLayout from "@/components/trips/SeatLayout";
import { getTripById } from "@/lib/tripsData";
import { getBookedSeats } from "@/lib/seats";

export default async function SeatsPage({ searchParams }) {
  const params = await searchParams;
  const trip = getTripById(params?.tripId);

  if (!trip) return <InvalidBooking />;

  const date = params?.date || "";
  const passengers = params?.passengers || "1";

  // Link back to the same search results
  const back = new URLSearchParams({
    origin: trip.origin,
    destination: trip.destination,
  });
  if (date) back.set("date", date);
  if (params?.passengers) back.set("passengers", params.passengers);

  return (
    <div className="min-h-screen bg-background pb-20">
      <BookingHeader
        current={2}
        title="Select your seats"
        subtitle={`${trip.origin} to ${trip.destination} · ${trip.departureTime} · ${trip.busType}`}
      />

      <div className="container-page py-8">
        <Link
          href={`/trips?${back.toString()}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition hover:gap-3"
        >
          <ArrowLeft size={16} />
          Back to results
        </Link>

        <SeatLayout
          trip={trip}
          bookedSeats={getBookedSeats(trip)}
          date={date}
          passengers={passengers}
        />
      </div>
    </div>
  );
}