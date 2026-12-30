import Link from "next/link";
import { notFound } from "next/navigation";
import BookingStatusBadge from "@/components/my-bookings/BookingStatusBadge";
import CancelBookingButton from "@/components/my-bookings/CancelBookingButton";
import {
  bookings,
  cancellationPolicy,
  formatDate,
  getBookingById,
  getTotal,
} from "@/lib/bookingsData";

export function generateStaticParams() {
  return bookings.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const booking = getBookingById(id);
  return { title: booking ? `Booking ${booking.reference} | SwiftRide` : "Booking not found | SwiftRide" };
}

export default async function BookingDetailsPage({ params }) {
  const { id } = await params;
  const booking = getBookingById(id);
  if (!booking) notFound();

  const total = getTotal(booking);

  return (
    <main className="py-10 md:py-14">
      <div className="container-page">
        <Link href="/my-bookings" className="text-sm font-medium text-brand-primary hover:underline">
          ← Back to My Bookings
        </Link>

        {/* Header */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-text-secondary">{booking.reference}</p>
            <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">
              {booking.from} → {booking.to}
            </h1>
          </div>
          <BookingStatusBadge status={booking.status} />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Main column */}
          <div className="space-y-8 lg:col-span-2">
            {/* Trip */}
            <Card title="Trip details">
              <div className="grid gap-6 sm:grid-cols-2">
                <Info label="Date" value={formatDate(booking.date)} />
                <Info label="Duration" value={booking.duration} />
                <Info label="Departure" value={`${booking.departureTime} · ${booking.pickup}`} />
                <Info label="Arrival" value={`${booking.arrivalTime} · ${booking.dropoff}`} />
                <Info label="Bus" value={`${booking.busName} (${booking.busType})`} />
                <Info label="Seat(s)" value={booking.seats.join(", ")} />
              </div>
            </Card>

            {/* Passenger */}
            <Card title="Passenger information">
              <div className="grid gap-6 sm:grid-cols-2">
                <Info label="Name" value={booking.passenger.name} />
                <Info label="Phone" value={booking.passenger.phone} />
                <Info label="Email" value={booking.passenger.email} />
              </div>
            </Card>

            {/* Cancellation policy */}
            <Card title="Cancellation rules">
              <ul className="divide-y divide-border">
                {cancellationPolicy.map((item) => (
                  <li key={item.rule} className="flex justify-between gap-4 py-3 text-sm">
                    <span className="text-text-secondary">{item.rule}</span>
                    <span className="font-semibold text-text-primary">{item.refund}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-background p-6">
              <h2 className="text-lg font-bold">Payment summary</h2>
              <div className="mt-4 space-y-3 text-sm">
                <Row label={`Seats (${booking.seats.length} × $${booking.pricePerSeat})`} value={`$${total}`} />
                <Row label="Payment method" value={booking.paymentMethod} />
                <Row label="Booked on" value={formatDate(booking.bookedOn)} />
                {booking.cancelledOn && <Row label="Cancelled on" value={formatDate(booking.cancelledOn)} />}
                <div className="flex justify-between border-t border-border pt-3 text-base font-bold text-brand-navy">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>
            </div>

            {booking.status !== "cancelled" && (
              <div className="rounded-2xl border border-border bg-background p-6">
                <h2 className="text-lg font-bold">Actions</h2>
                <div className="mt-4 flex flex-col items-start gap-3">
                  <Link
                    href={`/my-bookings/${booking.id}/ticket`}
                    className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    View ticket
                  </Link>

                  {booking.status === "upcoming" && <CancelBookingButton booking={booking} />}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

function Card({ title, children }) {
  return (
    <section className="rounded-2xl border border-border bg-background p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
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

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-text-secondary">{label}</span>
      <span className="font-medium text-text-primary">{value}</span>
    </div>
  );
}