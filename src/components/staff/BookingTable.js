import Link from "next/link";
import { ArrowRight } from "lucide-react";

const statusStyle = {
  Confirmed: "bg-green-100 text-success",
  "Checked in": "bg-green-100 text-success",
  Pending: "bg-amber-100 text-warning",
};

export default function BookingTable({ bookings = [], onRowClick }) {
  return (
    <div className="rounded-2xl border border-border bg-white shadow-sm">
      <div className="flex items-start justify-between p-6">
        <div>
          <h2 className="font-heading text-xl font-bold">Today’s departures</h2>
          <p className="text-sm text-text-secondary">Live operational overview</p>
        </div>
        {/* <Link
          href="/staff/bookings"
          className="flex items-center gap-2 font-semibold text-brand-primary"
        >
          View all <ArrowRight className="h-4 w-4" />
        </Link> */}
      </div>

      <table className="w-full text-left">
        <thead className="border-y border-border text-xs tracking-wider text-text-secondary">
          <tr>
            <th className="px-6 py-3">TRIP</th>
            <th className="px-6 py-3">PASSENGER</th>
            <th className="px-6 py-3">TIME</th>
            <th className="px-6 py-3">STATUS</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 && (
            <tr>
              <td colSpan={4} className="px-6 py-8 text-center text-text-secondary">
                No bookings found
              </td>
            </tr>
          )}
          {bookings.map((b) => (
            <tr
              key={b.id}
              onClick={onRowClick ? () => onRowClick(b) : undefined}
              className={`border-b border-border last:border-0 ${
                onRowClick ? "cursor-pointer hover:bg-surface" : ""
              }`}
            >
              <td className="px-6 py-4">
                <p className="font-bold text-brand-navy">{b.id}</p>
                <p className="text-sm text-text-secondary">{b.route}</p>
              </td>
              <td className="px-6 py-4 text-text-secondary">{b.passenger}</td>
              <td className="px-6 py-4 text-text-secondary">{b.time}</td>
              <td className="px-6 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[b.status]}`}
                >
                  {b.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}