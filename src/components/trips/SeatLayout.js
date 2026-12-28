"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BusFront } from "lucide-react";
import BookingSummary from "@/components/booking/BookingSummary";
import { SEAT_ROWS, getAllSeatIds } from "@/lib/seats";

const rows = Array.from({ length: SEAT_ROWS }, (_, i) => i + 1);
const allSeatIds = getAllSeatIds();

function Seat({ id, state, onToggle }) {
  const styles = {
    available:
      "border border-black/15 bg-white text-brand-navy hover:border-brand-primary hover:bg-brand-primary/5",
    selected: "border border-brand-primary bg-brand-primary text-white shadow-sm",
    booked:
      "cursor-not-allowed border border-transparent bg-black/10 text-text-secondary/50 line-through",
  };

  return (
    <button
      type="button"
      disabled={state === "booked"}
      aria-pressed={state === "selected"}
      aria-label={`Seat ${id}, ${state}`}
      onClick={() => onToggle(id)}
      className={`flex h-10 w-10 items-center justify-center rounded-lg text-xs font-bold transition ${styles[state]}`}
    >
      {id}
    </button>
  );
}

function LegendItem({ className, label }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-text-secondary">
      <span className={`h-4 w-4 rounded ${className}`} />
      {label}
    </span>
  );
}

export default function SeatLayout({ trip, bookedSeats, date, passengers }) {
  const max = Math.max(
    1,
    Math.min(Number(passengers) || 1, 8, trip.availableSeats)
  );
  const [selected, setSelected] = useState([]);
  const [hint, setHint] = useState("");

  function toggle(id) {
    setHint("");
    if (selected.includes(id)) {
      setSelected(selected.filter((s) => s !== id));
      return;
    }
    if (max === 1) {
      setSelected([id]); // one passenger: clicking another seat swaps it
      return;
    }
    if (selected.length >= max) {
      setHint(`You can select up to ${max} seats for this booking.`);
      return;
    }
    setSelected([...selected, id]);
  }

  // keep seats in bus order (1A, 1B, 2A ...) for display and for the URL
  const orderedSeats = allSeatIds.filter((id) => selected.includes(id));
  const ready = orderedSeats.length === max;

  const params = new URLSearchParams({
    tripId: String(trip.id),
    seats: orderedSeats.join(","),
  });
  if (date) params.set("date", date);
  params.set("passengers", String(max));

  const stateOf = (id) =>
    bookedSeats.includes(id)
      ? "booked"
      : selected.includes(id)
        ? "selected"
        : "available";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
      {/* Seat map */}
      <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-brand-navy">
              Choose your {max === 1 ? "seat" : `${max} seats`}
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              {selected.length} of {max} selected
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <LegendItem
              label="Available"
              className="border border-black/15 bg-white"
            />
            <LegendItem label="Selected" className="bg-brand-primary" />
            <LegendItem label="Booked" className="bg-black/10" />
          </div>
        </div>

        {/* The bus */}
        <div className="mx-auto mt-8 w-full max-w-xs rounded-[2rem] border-2 border-black/10 bg-surface/60 px-5 pb-6 pt-4">
          <div className="mb-4 flex items-center justify-between border-b border-dashed border-black/10 pb-3 text-xs font-semibold text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <BusFront size={16} />
              Front
            </span>
            <span>Driver</span>
          </div>

          {rows.map((row) => (
            <div
              key={row}
              className="mb-2 flex items-center justify-center gap-2"
            >
              <span className="w-5 text-center text-xs text-text-secondary">
                {row}
              </span>
              {["A", "B"].map((l) => (
                <Seat
                  key={l}
                  id={`${row}${l}`}
                  state={stateOf(`${row}${l}`)}
                  onToggle={toggle}
                />
              ))}
              <span className="w-6" aria-hidden="true" />
              {["C", "D"].map((l) => (
                <Seat
                  key={l}
                  id={`${row}${l}`}
                  state={stateOf(`${row}${l}`)}
                  onToggle={toggle}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Summary + continue */}
      <BookingSummary trip={trip} date={date} seats={orderedSeats}>
        {hint && (
          <p className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-700">
            {hint}
          </p>
        )}
        {ready ? (
          <Link
            href={`/booking?${params.toString()}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
          >
            Continue
            <ArrowRight size={16} />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-xl bg-black/10 px-5 py-3 text-sm font-bold text-text-secondary"
          >
            Select {max === 1 ? "a seat" : `${max} seats`} to continue
          </button>
        )}
      </BookingSummary>
    </div>
  );
}