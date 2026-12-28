import TicketQr from "./TicketQr";
import { formatDate, getTotal } from "@/lib/bookingsData";

export default function TicketCard({ booking }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-background shadow-sm">
      {/* Header */}
      <div className="bg-brand-navy px-6 py-6 md:px-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-accent">SwiftRide e-ticket</p>
        <h2 className="mt-2 text-3xl font-extrabold text-white!">
          {booking.from} → {booking.to}
        </h2>
        <p className="mt-1 text-white/80">
          {formatDate(booking.date)} · {booking.departureTime}
        </p>
      </div>

      {/* Body */}
      <div className="grid gap-8 p-6 md:grid-cols-3 md:p-10">
        <div className="grid grid-cols-2 gap-6 md:col-span-2">
          <Info label="Booking reference" value={booking.reference} />
          <Info label="Passenger" value={booking.passenger.name} />
          <Info label="Departure" value={booking.departureTime} />
          <Info label="Arrival" value={booking.arrivalTime} />
          <Info label="Bus" value={`${booking.busName} (${booking.busType})`} />
          <Info label="Seat(s)" value={booking.seats.join(", ")} />
          <Info label="Pick-up" value={booking.pickup} />
          <Info label="Drop-off" value={booking.dropoff} />
          <Info label="Total paid" value={`$${getTotal(booking)}`} />
          <Info label="Phone" value={booking.passenger.phone} />
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-6">
          <TicketQr value={booking.reference} />
          <p className="mt-4 text-center text-xs text-text-secondary">
            Show this QR code to the driver when boarding
          </p>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{label}</p>
      <p className="mt-1 font-semibold text-text-primary">{value}</p>
    </div>
  );
}