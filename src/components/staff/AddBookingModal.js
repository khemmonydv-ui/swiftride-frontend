"use client";

import { useState } from "react";

export default function BookingModal({ booking, edit, onClose, onSave }) {
  const [form, setForm] = useState(booking);
  const inputClass = "w-full rounded-xl border border-border px-4 py-2 disabled:bg-surface";

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6">
        <h2 className="font-heading text-xl font-bold">
          {edit ? "Edit" : "View"} {booking.id}
        </h2>

        {["passenger", "route", "time"].map((name) => (
          <label key={name} className="block text-sm font-medium capitalize">
            {name}
            <input name={name} value={form[name]} onChange={change} disabled={!edit} required className={inputClass} />
          </label>
        ))}

        <label className="block text-sm font-medium">
          Status
          <select name="status" value={form.status} onChange={change} disabled={!edit} className={inputClass}>
            <option>Pending</option>
            <option>Confirmed</option>
            <option>Checked in</option>
          </select>
        </label>

        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="rounded-xl border border-border px-5 py-2">
            Close
          </button>
          {edit && (
            <button type="submit" className="rounded-xl bg-brand-primary px-5 py-2 text-white">
              Save
            </button>
          )}
        </div>
      </form>
    </div>
  );
}