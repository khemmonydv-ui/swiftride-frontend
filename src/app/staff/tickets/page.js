"use client";

import { useState } from "react";
import { Ticket } from "lucide-react";

const tickets = [
  {
    id: "SR-270115-001", passenger: "Sokha Chan", phone: "+855 12 345 678",
    from: "Phnom Penh", to: "Siem Reap", date: "Fri, 15 Jan 2027",
    departure: "08:00", arrival: "14:00", seats: "A3, A4", total: "$20",
    bus: "SwiftRide Express (VIP Limousine)",
    pickup: "SwiftRide Station, Phnom Penh", dropoff: "Siem Reap Bus Terminal",
  },
  {
    id: "SR-270115-002", passenger: "Chan Dara", phone: "+855 10 000 002",
    from: "Phnom Penh", to: "Sihanoukville", date: "Fri, 15 Jan 2027",
    departure: "10:00", arrival: "13:00", seats: "B1", total: "$12",
    bus: "SwiftRide Express (VIP Limousine)",
    pickup: "SwiftRide Station, Phnom Penh", dropoff: "Sihanoukville Bus Terminal",
  },
];

export default function TicketsPage() {
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");

  function verify(e) {
    e.preventDefault();
    const id = code.trim().toUpperCase().replace("#", "");
    const ticket = tickets.find((t) => t.id === id);

    setSelected(ticket || null);

    if (!ticket) return setMessage(`Ticket ${id} not found`);

    setMessage(verified.includes(id) ? "This ticket was already used" : "");
    if (!verified.includes(id)) setVerified([...verified, id]);
    setCode("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-3xl font-bold">Ticket verification</h2>
        <p className="text-text-secondary">Enter the booking reference on the e-ticket</p>
      </div>

      <form onSubmit={verify} className="flex max-w-xl gap-3">
        <div className="relative flex-1">
          <Ticket className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary" />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="SR-270115-001"
            required
            className="w-full rounded-xl border border-border bg-white py-3 pl-12 pr-4 outline-none focus:border-brand-primary"
          />
        </div>
        <button type="submit" className="rounded-xl bg-brand-primary px-6 py-3 font-semibold text-white hover:opacity-90">
          Verify
        </button>
      </form>

      {message && <p className="font-semibold text-red-600">{message}</p>}

      {selected && (
        <div className="max-w-3xl overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
          <div className="bg-brand-navy p-6 text-white">
            <p className="text-xs font-bold text-amber-400">SWIFTRIDE E-TICKET</p>
            <h3 className="font-heading text-2xl font-bold">
              {selected.from} → {selected.to}
            </h3>
            <p className="text-sm text-white/80">{selected.date} · {selected.departure}</p>
          </div>
          <dl className="grid grid-cols-2 gap-5 p-6 md:grid-cols-3">
            {[
              ["Booking reference", selected.id],
              ["Passenger", selected.passenger],
              ["Phone", selected.phone],
              ["Departure", selected.departure],
              ["Arrival", selected.arrival],
              ["Seat(s)", selected.seats],
              ["Bus", selected.bus],
              ["Pick-up", selected.pickup],
              ["Drop-off", selected.dropoff],
              ["Total paid", selected.total],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs uppercase text-text-secondary">{label}</dt>
                <dd className="text-sm font-bold text-brand-navy">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex justify-end gap-3 border-t border-border p-4">
            <button onClick={() => { setSelected(null); setMessage(""); }} className="rounded-xl border border-border px-5 py-2 font-semibold">
              ← Back
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-text-secondary">
            <tr>
              {["Reference", "Passenger", "Route", "Date & time", "Seats", "Status"].map((title) => (
                <th key={title} className="px-5 py-3">{title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => {
              const ok = verified.includes(t.id);
              return (
                <tr key={t.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-4 font-bold text-brand-navy">{t.id}</td>
                  <td className="px-5 py-4">{t.passenger}</td>
                  <td className="px-5 py-4 text-text-secondary">{t.from} → {t.to}</td>
                  <td className="px-5 py-4 text-text-secondary">{t.date} · {t.departure}</td>
                  <td className="px-5 py-4">{t.seats}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        ok ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {ok ? "Verified" : "Not verified"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}