"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import BookingTable from "../../../components/staff/BookingTable";
import BookingModal from "../../../components/staff/AddBookingModal";

const API = "http://localhost:8000/api/bookings";

const data = [
  {
    id: "SR-270115-001", route: "Phnom Penh → Siem Reap", status: "Upcoming",
    date: "Fri, 15 Jan 2027", time: "08:00", arrival: "14:00", duration: "6 h",
    pickup: "SwiftRide Station, Phnom Penh", dropoff: "Siem Reap Bus Terminal",
    bus: "SwiftRide Express (VIP Limousine)", seats: "A3, A4",
    passenger: "Sokha Chan", phone: "+855 12 345 678", email: "sokha@example.com",
    payment: "Credit / Debit Card", bookedOn: "Thu, 10 Dec 2026", total: "$20",
  },
  {
    id: "SR-270115-002", route: "Phnom Penh → Sihanoukville", status: "Upcoming",
    date: "Fri, 15 Jan 2027", time: "10:00", arrival: "13:00", duration: "3 h",
    pickup: "SwiftRide Station, Phnom Penh", dropoff: "Sihanoukville Bus Terminal",
    bus: "SwiftRide Express (VIP Limousine)", seats: "B1",
    passenger: "Chan Dara", phone: "+855 10 000 002", email: "dara@example.com",
    payment: "ABA Pay", bookedOn: "Sat, 12 Dec 2026", total: "$12",
  },
  {
    id: "SR-270115-003", route: "Phnom Penh → Battambang", status: "Completed",
    date: "Fri, 15 Jan 2027", time: "11:15", arrival: "16:15", duration: "5 h",
    pickup: "SwiftRide Station, Phnom Penh", dropoff: "Battambang Bus Terminal",
    bus: "SwiftRide Express (VIP Limousine)", seats: "C2, C3",
    passenger: "Kim Sopheap", phone: "+855 10 000 003", email: "sopheap@example.com",
    payment: "Cash", bookedOn: "Mon, 14 Dec 2026", total: "$18",
  },
  {
    id: "SR-270115-004", route: "Phnom Penh → Kampot", status: "Cancelled",
    date: "Fri, 15 Jan 2027", time: "13:15", arrival: "16:15", duration: "3 h",
    pickup: "SwiftRide Station, Phnom Penh", dropoff: "Kampot Bus Terminal",
    bus: "SwiftRide Express (VIP Limousine)", seats: "D4",
    passenger: "Heng Visal", phone: "+855 10 000 004", email: "visal@example.com",
    payment: "Credit / Debit Card", bookedOn: "Tue, 15 Dec 2026", total: "$8",
  },
];

const emptyBooking = {
  route: "", date: "", time: "", arrival: "", duration: "", bus: "", seats: "",
  passenger: "", phone: "", email: "", payment: "", total: "", status: "Upcoming",
};

const formatDate = (date) =>
  date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

export default function BookingsPage() {
  const [bookings, setBookings] = useState(data);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // { booking, edit, isNew }

  const filtered = bookings.filter((b) =>
    `${b.id} ${b.passenger}`.toLowerCase().includes(search.toLowerCase())
  );

  // send the change to Laravel
  function api(method, id, body) {
    fetch(id ? `${API}/${id}` : API, {
      method,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: body && JSON.stringify(body),
    }).catch(() => console.log("API not ready"));
  }

  // SR-YYMMDD-005: the last number keeps counting up (001, 002, 003...)
  function nextId(date) {
    const day = date.slice(2).replaceAll("-", ""); // "2027-01-15" -> "270115"
    const numbers = bookings.map((booking) => Number(booking.id.split("-")[2] || 0));
    const next = String(Math.max(0, ...numbers) + 1).padStart(3, "0");
    return `SR-${day}-${next}`;
  }

  function add(form) {
    const booking = {
      ...form,
      id: nextId(form.date),
      date: formatDate(new Date(`${form.date}T00:00`)),
      bookedOn: formatDate(new Date()),
    };
    setBookings([...bookings, booking]); // add under the others
    setModal(null);
    api("POST", null, booking);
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

      <div className="flex items-center justify-between gap-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search passenger or ID"
          className="w-full max-w-sm rounded-xl border border-border px-4 py-3"
        />
        <button
          type="button"
          onClick={() => setModal({ booking: emptyBooking, edit: true, isNew: true })}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-primary px-5 py-3 font-semibold text-white"
        >
          <Plus size={18} /> Add booking
        </button>
      </div>

      <BookingTable
        bookings={filtered}
        onView={(booking) => setModal({ booking, edit: false })}
        onEdit={(booking) => setModal({ booking, edit: true })}
        onDelete={remove}
      />

      {modal && (
        <BookingModal {...modal} onClose={() => setModal(null)} onSave={modal.isNew ? add : update} />
      )}
    </div>
  );
}