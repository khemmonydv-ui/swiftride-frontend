import { Eye, Pencil, Trash2 } from "lucide-react";

const statusStyle = {
  Confirmed: "bg-green-100 text-success",
  "Checked in": "bg-green-100 text-success",
  Pending: "bg-amber-100 text-warning",
};

export default function BookingTable({
  bookings = [],
  onRowClick,
  onView,
  onEdit,
  onDelete,
}) {
  const handle = (fn, b) => (e) => {
    e.stopPropagation();
    fn?.(b);
  };

  return (
    <div className="rounded-2xl border border-border bg-white shadow-sm">
      <div className="flex items-start justify-between p-6">
        <div>
          <h2 className="font-heading text-xl font-bold">Today’s departures</h2>
          <p className="text-sm text-text-secondary">Live operational overview</p>
        </div>
      </div>

      <table className="w-full text-left">
        <thead className="border-y border-border text-xs tracking-wider text-text-secondary">
          <tr>
            <th className="px-6 py-3">TRIP</th>
            <th className="px-6 py-3">PASSENGER</th>
            <th className="px-6 py-3">TIME</th>
            <th className="px-6 py-3">STATUS</th>
            <th className="px-6 py-3 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-text-secondary">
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
              <td className="px-6 py-4">
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    title="View"
                    aria-label="View booking"
                    onClick={handle(onView, b)}
                    className="rounded-md p-1.5 text-text-secondary transition hover:bg-surface hover:text-brand-primary"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    title="Edit"
                    aria-label="Edit booking"
                    onClick={handle(onEdit, b)}
                    className="rounded-md p-1.5 text-text-secondary transition hover:bg-surface hover:text-brand-primary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    title="Delete"
                    aria-label="Delete booking"
                    onClick={handle(onDelete, b)}
                    className="rounded-md p-1.5 text-text-secondary transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}