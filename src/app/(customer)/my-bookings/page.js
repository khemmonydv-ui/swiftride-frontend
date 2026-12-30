import MyBookingsList from "@/components/my-bookings/MyBookingsList";
import { bookings } from "@/lib/bookingsData";

export const metadata = {
  title: "My Bookings | SwiftRide",
  description: "View and manage your SwiftRide bus bookings.",
};

export default function MyBookingsPage() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-brand-navy py-16 md:py-24">
        <div className="container-page">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-accent">My Booking</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-white! md:text-5xl">
            Manage your trips
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            View your tickets, check booking status and cancel trips according to our cancellation rules.
          </p>
        </div>
      </section>

      {/* Bookings */}
      <section className="py-12 md:py-16">
        <div className="container-page">
          <MyBookingsList bookings={bookings} />
        </div>
      </section>
    </main>
  );
}