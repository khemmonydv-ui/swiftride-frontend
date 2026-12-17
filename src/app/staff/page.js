"use client";

import { useState } from "react";
import { Plus, FileText, Ticket, Clock, Bus, Settings } from "lucide-react";
import BookingTable from "../../components/staff/BookingTable";
import AddBookingModal from "../../components/staff/AddBookingModal";

const initialBookings = [
  { id: "#SR-84920", route: "SFO → LAX", passenger: "Olivia Martin", time: "7:30 AM", status: "Confirmed" },
  { id: "#SR-84919", route: "SFO → LAX", passenger: "Noah Williams", time: "10:00 AM", status: "Checked in" },
  { id: "#SR-84918", route: "SFO → LAX", passenger: "Emma Davis", time: "11:15 AM", status: "Pending" },
  { id: "#SR-84917", route: "SFO → LAX", passenger: "Liam Wilson", time: "1:15 PM", status: "Confirmed" },
];

const bars = [
  { day: "M", height: 50 },
  { day: "T", height: 70 },
  { day: "W", height: 60 },
  { day: "T", height: 85 },
  { day: "F", height: 95 },
  { day: "S", height: 40 },
  { day: "S", height: 30 },
];

export default function StaffDashboardPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [open, setOpen] = useState(false);

  const added = bookings.length - initialBookings.length;

  const stats = [
    { label: "Today’s bookings", value: 124 + added, badge: "+8.2%", icon: FileText },
    { label: "Checked in", value: 89, badge: "72%", icon: Ticket },
    {
      label: "Pending",
      value: 27 + bookings.slice(0, added).filter((b) => b.status === "Pending").length,
      badge: "Needs review",
      icon: Clock,
    },
    { label: "Departures", value: 18, badge: "6 remaining", icon: Bus },
  ];

  function handleAdd(newBooking) {
    const id = `#SR-${84921 + added}`;
    setBookings([{ id, ...newBooking }, ...bookings]);
    setOpen(false);
  }

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-lg text-text-secondary">Good morning, Maya</p>
          <h2 className="font-heading text-4xl font-bold">
            Here’s what’s happening today.
          </h2>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-brand-primary px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          <Plus className="h-5 w-5" />
          Add booking
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface">
                  <Icon className="h-6 w-6 text-brand-primary" />
                </div>
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-brand-primary">
                  {s.badge}
                </span>
              </div>
              <p className="mt-6 text-text-secondary">{s.label}</p>
              <p className="font-heading text-4xl font-bold text-brand-navy">
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Table + Performance */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <BookingTable bookings={bookings} />
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold">Performance</h2>
            <Settings className="h-5 w-5 text-text-secondary" />
          </div>

          <div className="mt-6 flex h-40 items-end justify-between gap-2">
            {bars.map((b, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <div
                  className="w-full rounded-t-md bg-brand-primary"
                  style={{ height: `${b.height}%` }}
                />
                <span className="text-xs text-text-secondary">{b.day}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-surface p-4">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Weekly target</span>
              <span className="font-bold text-brand-primary">84%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white">
              <div className="h-2 w-[84%] rounded-full bg-brand-primary" />
            </div>
          </div>
        </div>
      </div>

      {open && (
        <AddBookingModal onClose={() => setOpen(false)} onSubmit={handleAdd} />
      )}
    </div>
  );
}