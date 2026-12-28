"use client";

import { useState } from "react";

const sections = [
  ["Trip details", [["Date", "date"], ["Duration", "duration"], ["Departure", "time", "pickup"], ["Arrival", "arrival", "dropoff"], ["Bus", "bus"], ["Seat(s)", "seats"]]],
  ["Passenger information", [["Name", "passenger"], ["Phone", "phone"], ["Email", "email"]]],
  ["Payment summary", [["Payment method", "payment"], ["Booked on", "bookedOn"], ["Total", "total"]]],
];

const editable = ["passenger", "phone", "email", "seats"];

export default function BookingModal({ booking, edit, onClose, onSave }) {
  const [form, setForm] = useState(booking);
  const inputClass = "mt-1 w-full rounded-lg border border-border px-3 py-2 text-sm";

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={submit} className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl bg-white p-6">
        <div>
          <p className="text-xs font-bold text-text-secondary">{booking.id}</p>
          <h2 className="font-heading text-2xl font-bold text-brand-navy">{booking.route}</h2>
          {!edit && (
            <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold text-brand-primary">
              {booking.status}
            </span>
          )}
        </div>

        {sections.map(([title, items]) => (
          <section key={title} className="rounded-xl border border-border p-4">
            <h3 className="mb-3 font-heading font-bold text-brand-navy">{title}</h3>
            <div className="grid grid-cols-2 gap-4">
              {items.map(([label, key, place]) => (
                <label key={key} className="block min-w-0">
                  <span className="text-xs font-semibold uppercase text-text-secondary">{label}</span>
                  {edit && editable.includes(key) ? (
                    <input name={key} value={form[key] || ""} onChange={change} required className={inputClass} />
                  ) : (
                    <span className="block break-words text-sm font-bold text-brand-navy">
                      {booking[key] || "-"}
                      {place && booking[place] ? ` · ${booking[place]}` : ""}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </section>
        ))}

        {edit && (
          <label className="block text-sm font-medium">
            Status
            <select name="status" value={form.status} onChange={change} className={inputClass}>
              <option>Upcoming</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </label>
        )}

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-xl border border-border px-5 py-2 font-semibold">
            Close
          </button>
          {edit && (
            <button type="submit" className="rounded-xl bg-brand-primary px-5 py-2 font-semibold text-white">
              Save
            </button>
          )}
        </div>
      </form>
    </div>
  );
}