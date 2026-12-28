import Link from "next/link";
import { notFound } from "next/navigation";
import TicketCard from "@/components/my-bookings/TicketCard";
import PrintTicketButton from "@/components/my-bookings/PrintTicketButton";
import { bookings, getBookingById } from "@/lib/bookingsData";

export function generateStaticParams() {
  return bookings.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const booking = getBookingById(id);
  return { title: booking ? `Ticket ${booking.reference} | SwiftRide` : "Ticket not found | SwiftRide" };
}

export default async function TicketPage({ params }) {
  const { id } = await params;
  const booking = getBookingById(id);
  if (!booking || booking.status === "cancelled") notFound();

  return (
    <main className="py-10 md:py-14">
      <div className="container-page max-w-4xl!">
        <Link
          href={`/my-bookings/${booking.id}`}
          className="text-sm font-medium text-brand-primary hover:underline print:hidden"
        >
          ← Back to booking details
        </Link>

        <div className="mt-6">
          <TicketCard booking={booking} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <PrintTicketButton />
          <p className="text-sm text-text-secondary print:hidden">
            In the print window, choose &quot;Save as PDF&quot; to download your ticket.
          </p>
        </div>
      </div>
    </main>
  );
}