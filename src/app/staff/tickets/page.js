"use client";

import { useState } from "react";
import { Ticket } from "lucide-react";

const tickets = [
  { id: "SR-84920", passenger: "Sok Sreyneang", route: "Phnom Penh → Siem Reap", time: "7:30 AM" },
  { id: "SR-84919", passenger: "Chan Dara", route: "Phnom Penh → Sihanoukville", time: "10:00 AM" },
  { id: "SR-84918", passenger: "Kim Sopheap", route: "Phnom Penh → Battambang", time: "11:15 AM" },
  { id: "SR-84917", passenger: "Heng Visal", route: "Phnom Penh → Kampot", time: "1:15 PM" },
];

export default function TicketsPage() {
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState([]);
  const [error, setError] = useState("");

  function verify(e) {
    e.preventDefault();
    const id = code.trim().toUpperCase().replace("#", "");

    if (!tickets.some((t) => t.id === id)) {
      setError(`Ticket ${id} not found`);
      return;
    }

    setVerified([...verified, id]);
    setError("");
    setCode("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-3xl font-bold">Ticket verification</h2>
        <p className="text-text-secondary">Enter a ticket ID to check it</p>
      </div>

      <form onSubmit={verify} className="flex max-w-xl gap-3">
        <div className="relative flex-1">
          <Ticket className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary" />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="SR-84920"
            required
            className="w-full rounded-xl border border-border bg-white py-3 pl-12 pr-4 outline-none focus:border-brand-primary"
          />
        </div>
        <button type="submit" className="rounded-xl bg-brand-primary px-6 py-3 font-semibold text-white hover:opacity-90">
          Verify
        </button>
      </form>

      {error && <p className="font-semibold text-red-600">{error}</p>}

      <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-text-secondary">
            <tr>
              {["Ticket", "Passenger", "Route", "Time", "Status"].map((title) => (
                <th key={title} className="px-5 py-3">{title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => {
              const ok = verified.includes(t.id);
              return (
                <tr key={t.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-4 font-bold text-brand-navy">#{t.id}</td>
                  <td className="px-5 py-4">{t.passenger}</td>
                  <td className="px-5 py-4 text-text-secondary">{t.route}</td>
                  <td className="px-5 py-4 text-text-secondary">{t.time}</td>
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