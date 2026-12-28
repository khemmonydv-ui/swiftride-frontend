import Link from "next/link";
import StatusBadge from "./StatusBadge";
import { ArrowRightIcon } from "./Icons";

export default function RecentBookings({ bookings }) {
  return (
    <section className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-background shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="text-lg font-bold">Recent bookings</h2>
          <p className="text-xs text-text-secondary">Live operational overview</p>
        </div>
        <Link href="/admin/bookings" className="flex items-center gap-2 text-sm font-bold text-brand-primary">
          View all <ArrowRightIcon className="size-4" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface/60 text-xs uppercase text-text-secondary">
            <tr>
              {["Booking", "Passenger", "Time", "Status"].map((head) => (
                <th key={head} className="px-5 py-3 font-bold">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td className="px-5 py-4">
                  <p className="font-bold text-brand-navy">#{booking.id}</p>
                  <p className="text-xs text-text-secondary">{booking.route}</p>
                </td>
                <td className="px-5 py-4 text-text-secondary">{booking.passenger}</td>
                <td className="whitespace-nowrap px-5 py-4 text-text-secondary">{booking.time}</td>
                <td className="px-5 py-4"><StatusBadge status={booking.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}