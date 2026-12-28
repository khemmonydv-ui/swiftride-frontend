"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

const timeOptions = [
  { value: "", label: "Any time" },
  { value: "morning", label: "Morning", hint: "Before 12:00" },
  { value: "afternoon", label: "Afternoon", hint: "12:00 – 17:59" },
  { value: "evening", label: "Evening", hint: "After 18:00" },
];

export default function TripFilters({
  search,
  departureTime,
  selectedBusTypes,
  busTypes,
  clearHref,
}) {
  const [open, setOpen] = useState(false);
  const { origin, destination, date, passengers, sortBy } = search;
  const activeCount = (departureTime ? 1 : 0) + selectedBusTypes.length;

  return (
    <aside className="lg:sticky lg:top-28">
      {/* Phone only: button that opens the filters */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-2xl border border-black/5 bg-white px-5 py-4 text-sm font-bold text-brand-navy shadow-sm lg:hidden"
      >
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-brand-primary" />
          Filters
          {activeCount > 0 && (
            <span className="rounded-full bg-brand-primary px-2 py-0.5 text-xs text-white">
              {activeCount}
            </span>
          )}
        </span>
        <ChevronDown
          size={18}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <form
        action="/trips"
        method="GET"
        className={`${open ? "block" : "hidden"} mt-3 rounded-2xl border border-black/5 bg-white p-5 shadow-sm lg:mt-0 lg:block`}
      >
        {origin && <input type="hidden" name="origin" value={origin} />}
        {destination && (
          <input type="hidden" name="destination" value={destination} />
        )}
        {date && <input type="hidden" name="date" value={date} />}
        {passengers && (
          <input type="hidden" name="passengers" value={passengers} />
        )}
        <input type="hidden" name="sortBy" value={sortBy} />

        <div className="hidden items-center gap-2 lg:flex">
          <SlidersHorizontal size={18} className="text-brand-primary" />
          <h2 className="text-base font-extrabold text-brand-navy">Filters</h2>
        </div>

        <fieldset className="lg:mt-5">
          <legend className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Departure time
          </legend>
          <div className="mt-3 space-y-3">
            {timeOptions.map((o) => (
              <label
                key={o.value || "any"}
                className="flex cursor-pointer items-center gap-3 text-sm text-text-primary"
              >
                <input
                  type="radio"
                  name="departureTime"
                  value={o.value}
                  defaultChecked={departureTime === o.value}
                  className="h-4 w-4 accent-brand-primary"
                />
                <span>{o.label}</span>
                {o.hint && (
                  <span className="ml-auto text-xs text-text-secondary">
                    {o.hint}
                  </span>
                )}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6 border-t border-black/5 pt-5">
          <legend className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            Bus type
          </legend>
          <div className="mt-3 space-y-3">
            {busTypes.map((b) => (
              <label
                key={b}
                className="flex cursor-pointer items-center gap-3 text-sm text-text-primary"
              >
                <input
                  type="checkbox"
                  name="busType"
                  value={b}
                  defaultChecked={selectedBusTypes.includes(b)}
                  className="h-4 w-4 rounded accent-brand-primary"
                />
                {b}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            className="flex-1 rounded-xl bg-brand-navy px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-125"
          >
            Apply filters
          </button>
          <Link
            href={clearHref}
            className="rounded-xl border border-black/10 px-4 py-2.5 text-sm font-semibold text-brand-navy transition hover:bg-surface"
          >
            Clear
          </Link>
        </div>
      </form>
    </aside>
  );
}