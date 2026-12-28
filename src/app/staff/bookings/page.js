"use client";

import { useState } from "react";
import BookingTable from "../../../components/staff/BookingTable"
import BookingModal from "../../../components/staff/AddBookingModal"

// const API = "http://localhost:8000/api/bookings";

const data = [
  { id: "#SR-84920", route: "SFO → LAX", passenger: "Olivia Martin", time: "7:30 AM", status: "Confirmed" },
  { id: "#SR-84919", route: "SFO → LAX", passenger: "Noah Williams", time: "10:00 AM", status: "Checked in" },
  { id: "#SR-84918", route: "SFO → LAX", passenger: "Emma Davis", time: "11:15 AM", status: "Pending" },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(data);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // { booking, edit }

  const filtered = bookings.filter((b) =>
    `${b.id} ${b.passenger}`.toLowerCase().includes(search.toLowerCase())
  );

  // send the change to Laravel
  function api(method, id, body) {
    fetch(`${API}/${id.replace("#", "")}`, {
      method,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: body && JSON.stringify(body),
    }).catch(() => console.log("API not ready"));
  }

  function update(booking) {
    setBookings(bookings.map((b) => (b.id === booking.id ? booking : b)));
    setModal(null);
    api("PUT", booking.id, booking);
  }

  function remove(booking) {
    if (!confirm(`Delete ${booking.id}?`)) return;
    setBookings(bookings.filter((b) => b.id !== booking.id));
    api("DELETE", booking.id);
  }

  return (
    <div className="space-y-6">
      <h2 className="font-heading text-3xl font-bold">Bookings</h2>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search passenger or ID"
        className="w-full max-w-sm rounded-xl border border-border px-4 py-3"
      />

      <BookingTable
        bookings={filtered}
        onView={(booking) => setModal({ booking, edit: false })}
        onEdit={(booking) => setModal({ booking, edit: true })}
        onDelete={remove}
      />

      {modal && (
        <BookingModal {...modal} onClose={() => setModal(null)} onSave={update} />
      )}
    </div>
  );
}