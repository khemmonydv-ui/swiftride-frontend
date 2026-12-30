"use client";

import { useState } from "react";
import Link from "next/link";
import BookingCard from "./BookingCard";

const tabs = [
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "cancelled", label: "Cancelled" },
];

export default function MyBookingsList({ bookings }) {
  const [activeTab, setActiveTab] = useState("upcoming");
  const filtered = bookings.filter((b) => b.status === activeTab);

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-border">
        {tabs.map((tab) => {
          const count = bookings.filter((b) => b.status === tab.key).length;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "border-brand-primary text-brand-primary"
                  : "border-transparent text-text-secondary hover:text-text-primary"
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* List */}
      <div className="mt-8 space-y-5">
        {filtered.length > 0 ? (
          filtered.map((booking) => <BookingCard key={booking.id} booking={booking} />)
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
            <h3 className="text-xl font-bold">No {activeTab} bookings</h3>
            <p className="mt-2 text-text-secondary">When you book a trip, it will appear here.</p>
            <Link
              href="/trips"
              className="mt-5 inline-block rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Find a trip
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}