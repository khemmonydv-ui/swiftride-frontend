"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Ticket } from "lucide-react";

const tickets = {
  "SR-84920": { passenger: "Olivia Martin", route: "SFO → LAX", time: "7:30 AM" },
  "SR-84919": { passenger: "Noah Williams", route: "SFO → LAX", time: "10:00 AM" },
  "SR-84918": { passenger: "Emma Davis", route: "SFO → LAX", time: "11:15 AM" },
  "SR-84917": { passenger: "Liam Wilson", route: "SFO → LAX", time: "1:15 PM" },
};

export default function TicketsPage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);

  function verify(e) {
    e.preventDefault();
    const key = code.trim().toUpperCase().replace("#", "");
    const ticket = tickets[key];
    setResult(ticket ? { valid: true, ...ticket } : { valid: false });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-3xl font-bold">Ticket verification</h2>
        <p className="text-text-secondary">Enter a ticket ID to check it</p>
      </div>

      <form
        onSubmit={verify}
        className="flex max-w-xl gap-3 rounded-2xl border border-border bg-white p-6 shadow-sm"
      >
        <div className="relative flex-1">
          <Ticket className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-secondary" />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="SR-84920"
            required
            className="w-full rounded-xl border border-border py-3 pl-12 pr-4 outline-none focus:border-brand-primary"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-brand-primary px-6 py-3 font-semibold text-white hover:opacity-90"
        >
          Verify
        </button>
      </form>

      {result && result.valid && (
        <div className="max-w-xl rounded-2xl border border-green-200 bg-green-50 p-6">
          <div className="flex items-center gap-3 text-success">
            <CheckCircle2 className="h-6 w-6" />
            <p className="font-bold">Valid ticket</p>
          </div>
          <p className="mt-3 font-semibold text-brand-navy">{result.passenger}</p>
          <p className="text-text-secondary">
            {result.route} · {result.time}
          </p>
        </div>
      )}

      {result && !result.valid && (
        <div className="max-w-xl rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-center gap-3 text-danger">
            <XCircle className="h-6 w-6" />
            <p className="font-bold">Ticket not found</p>
          </div>
        </div>
      )}
    </div>
  );
}