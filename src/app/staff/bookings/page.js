"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import BookingTable from "../../../components/staff/BookingTable";
import BookingDetailModal from "../../../components/staff/BookingDetailModal";

const API_URL = "http://localhost:8000/api"; // change to your Laravel URL

const initialBookings = [
  { id: "#SR-84920", route: "SFO → LAX", passenger: "Olivia Martin", time: "7:30 AM", status: "Confirmed" },
  { id: "#SR-84919", route: "SFO → LAX", passenger: "Noah Williams", time: "10:00 AM", status: "Checked in" },
  { id: "#SR-84918", route: "SFO → LAX", passenger: "Emma Davis", time: "11:15 AM", status: "Pending" },
  { id: "#SR-84917", route: "SFO → LAX", passenger: "Liam Wilson", time: "1:15 PM", status: "Confirmed" },
  { id: "#SR-84916", route: "LAX → SFO", passenger: "Ava Brown", time: "2:30 PM", status: "Pending" },
  { id: "#SR-84915", route: "LAX → SFO", passenger: "Ethan Clark", time: "4:00 PM", status: "Checked in" },
];

const filters = ["All", "Confirmed", "Checked in", "Pending"];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedId, setSelectedId] = useState(null);

  const selected = bookings.find((b) => b.id === selectedId);

  const filtered = bookings.filter(
    (b) =>
      (status === "All" || b.status === status) &&
      (b.passenger.toLowerCase().includes(search.toLowerCase()) ||
        b.id.toLowerCase().includes(search.toLowerCase()))
  );

  async function changeStatus(id, newStatus) {
    // update the screen right away
    setBookings(bookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b)));

    // save to backend (fails quietly if the API is not ready)
    try {
      await fetch(`${API_URL}/bookings/${id.replace("#", "")}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (error) {
      console.log("API not ready:", error);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-3xl font-bold">Bookings</h2>
        <p className="text-text-secondary">Click a booking to view or update it</p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search passenger or ID"
            className="w-full rounded-xl border border-border py-3 pl-12 pr-4 outline-none focus:border-brand-primary"
          />
        </div>

        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setStatus(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                status === f
                  ? "bg-brand-primary text-white"
                  : "bg-surface text-text-secondary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <BookingTable bookings={filtered} onRowClick={(b) => setSelectedId(b.id)} />

      {selected && (
        <BookingDetailModal
          booking={selected}
          onClose={() => setSelectedId(null)}
          onStatusChange={changeStatus}
        />
      )}
    </div>
  );
}