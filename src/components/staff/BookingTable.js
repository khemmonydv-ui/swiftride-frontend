import Link from "next/link";
import { ArrowRight, Eye, Pencil, Trash2 } from "lucide-react";

const badge = {
  Upcoming: "bg-blue-100 text-blue-600",
  Completed: "bg-gray-100 text-gray-600",
  Cancelled: "bg-red-100 text-red-600",
  Confirmed: "bg-emerald-100 text-emerald-700",
  "Checked in": "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
};

export default function BookingTable({ bookings, onView, onEdit, onDelete }) {
  // Overview passes no actions, Bookings page does
  const actions = Boolean(onView || onEdit || onDelete);
  const columns = ["Trip", "Passenger", "Time", "Status"];
  if (actions) columns.push("Actions");

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
      {!actions && (
        <div className="flex items-center justify-between p-5">
          <div>
            <h2 className="font-heading text-lg font-bold text-brand-navy">Today’s departures</h2>
            <p className="text-xs text-text-secondary">Live operational overview</p>
          </div>
          <Link href="/staff/bookings" className="flex items-center gap-2 text-sm font-bold text-brand-primary">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      <table className="w-full text-left">
        <thead className="border-y border-border bg-surface text-xs text-text-secondary">
          <tr>
            {columns.map((title) => (
              <th key={title} className="px-5 py-3">{title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="p-6 text-center text-text-secondary">
                No bookings found
              </td>
            </tr>
          )}
          {bookings.map((b) => (
            <tr key={b.id} className="border-b border-border last:border-0">
              <td className="px-5 py-4">
                <p className="text-sm font-bold text-brand-navy">{b.id}</p>
                <p className="text-xs text-text-secondary">{b.route}</p>
              </td>
              <td className="px-5 py-4 text-sm text-text-secondary">{b.passenger}</td>
              <td className="px-5 py-4 text-sm text-text-secondary">{b.time}</td>
              <td className="px-5 py-4">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[b.status]}`}>
                  {b.status}
                </span>
              </td>
              {actions && (
                <td className="px-5 py-4">
                  <div className="flex gap-3">
                    <button onClick={() => onView?.(b)} aria-label="View"  className="transition-colors hover:text-blue-600">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button onClick={() => onEdit?.(b)} aria-label="Edit"  className="transition-colors hover:text-blue-600">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => onDelete?.(b)} aria-label="Delete" className="transition-colors hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}