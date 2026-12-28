"use client";

import { useState } from "react";
import { Plus, FileText, Ticket, Clock, Bus, Settings } from "lucide-react";
import BookingTable from "../../components/staff/BookingTable";

const startBookings = [
  { id: "#SR-84920", route: "SFO → LAX", passenger: "Olivia Martin", time: "7:30 AM", status: "Confirmed" },
  { id: "#SR-84919", route: "SFO → LAX", passenger: "Noah Williams", time: "10:00 AM", status: "Checked in" },
  { id: "#SR-84918", route: "SFO → LAX", passenger: "Emma Davis", time: "11:15 AM", status: "Pending" },
  { id: "#SR-84917", route: "SFO → LAX", passenger: "Liam Wilson", time: "1:15 PM", status: "Confirmed" },
];

const days = ["M", "T", "W", "T", "F", "S", "S"];
const heights = [50, 70, 60, 85, 95, 40, 30];

const card = "rounded-2xl border border-border bg-white p-6 shadow-sm";
const input = "mt-1 w-full rounded-lg border border-border px-3 py-2";
const button = "rounded-xl bg-brand-primary px-5 py-2 font-semibold text-white";

export default function StaffDashboardPage() {
  const [bookings, setBookings] = useState(startBookings);
  const [open, setOpen] = useState(false);

  // the new bookings are at the top of the list
  const newBookings = bookings.slice(0, bookings.length - startBookings.length);
  const newPending = newBookings.filter((b) => b.status === "Pending");

  const stats = [
    ["Today’s bookings", 124 + newBookings.length, "+8.2%", FileText],
    ["Checked in", 89, "72%", Ticket],
    ["Pending", 27 + newPending.length, "Needs review", Clock],
    ["Departures", 18, "6 remaining", Bus],
  ];

  function addBooking(e) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target));
    const [hour, minute] = form.time.split(":");

    const booking = {
      id: `#SR-${84921 + newBookings.length}`,
      passenger: form.passenger,
      route: `${form.from} → ${form.to}`.toUpperCase(),
      time: `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`,
      status: form.status,
    };

    setBookings([booking, ...bookings]);
    setOpen(false);
  }

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-lg text-text-secondary">Good morning, Maya</p>
          <h2 className="font-heading text-4xl font-bold">Here’s what’s happening today.</h2>
        </div>
        <button onClick={() => setOpen(true)} className={`${button} flex items-center gap-2`}>
          <Plus className="h-5 w-5" /> Add booking
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, badge, Icon]) => (
          <div key={label} className={card}>
            <div className="flex items-start justify-between">
              <Icon className="h-12 w-12 rounded-xl bg-surface p-3 text-brand-primary" />
              <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-brand-primary">{badge}</span>
            </div>
            <p className="mt-6 text-text-secondary">{label}</p>
            <p className="font-heading text-4xl font-bold text-brand-navy">{value}</p>
          </div>
        ))}
      </div>

      {/* Table and chart */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <BookingTable bookings={bookings} />
        </div>

        <div className={card}>
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold">Performance</h2>
            <Settings className="h-5 w-5 text-text-secondary" />
          </div>

          <div className="mt-6 flex h-40 items-end gap-2">
            {days.map((day, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div className="w-full rounded-t-md bg-brand-primary" style={{ height: `${heights[i]}%` }} />
                <span className="text-xs text-text-secondary">{day}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-surface p-4">
            <div className="flex justify-between">
              <span className="text-text-secondary">Weekly target</span>
              <span className="font-bold text-brand-primary">84%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white">
              <div className="h-2 w-[84%] rounded-full bg-brand-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Popup form */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={addBooking} className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6">
            <h2 className="font-heading text-xl font-bold">Add booking</h2>
            <label className="block">Passenger name<input name="passenger" required className={input} /></label>
            <label className="block">From<input name="from" required maxLength={3} className={input} /></label>
            <label className="block">To<input name="to" required maxLength={3} className={input} /></label>
            <label className="block">Time<input name="time" type="time" required className={input} /></label>
            <label className="block">
              Status
              <select name="status" className={input}>
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Checked in</option>
              </select>
            </label>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setOpen(false)}>Cancel</button>
              <button className={button}>Save booking</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}