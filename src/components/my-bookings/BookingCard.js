import Link from "next/link";
import BookingStatusBadge from "./BookingStatusBadge";
import { formatDate, getTotal } from "@/lib/bookingsData";

export default function BookingCard({ booking }) {
  return (
    <div className="rounded-2xl border border-border bg-background p-6 transition hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-text-secondary">{booking.reference}</p>
        <BookingStatusBadge status={booking.status} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold">
            {booking.from} → {booking.to}
          </h3>
          <p className="mt-1 text-sm text-text-secondary">
            {formatDate(booking.date)} · {booking.departureTime} – {booking.arrivalTime}
          </p>
          <p className="mt-1 text-sm text-text-secondary">
            {booking.busName} · Seat {booking.seats.join(", ")}
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-text-secondary">Total</p>
          <p className="text-2xl font-bold text-brand-navy">${getTotal(booking)}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-5">
        <Link
          href={`/my-bookings/${booking.id}`}
          className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          View details
        </Link>
        {booking.status !== "cancelled" && (
          <Link
            href={`/my-bookings/${booking.id}/ticket`}
            className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-text-primary transition hover:bg-surface"
          >
            View ticket
          </Link>
        )}
      </div>
    </div>
  );
}