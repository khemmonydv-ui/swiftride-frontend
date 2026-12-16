"use client";

import { useEffect, useState } from "react";
import { MapPin, CalendarDays, Users, Search } from "lucide-react";

const cities = [
  "Phnom Penh",
  "Siem Reap",
  "Sihanoukville",
  "Kampot",
  "Battambang",
  "Kep",
  "Kampong Cham",
  "Poipet",
];

const fieldWrap =
  "flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 transition focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/15";

const inputStyle =
  "w-full bg-transparent text-sm font-semibold text-brand-navy placeholder:font-medium placeholder:text-text-secondary/70 focus:outline-none";

const labelStyle =
  "text-[11px] font-bold uppercase tracking-wider text-text-secondary";

export default function SearchForm() {
  // Today's date is computed in the browser only, because new Date()
  // during server prerendering is what caused the Next.js error.
  const [today, setToday] = useState("");

  useEffect(() => {
    // en-CA gives YYYY-MM-DD in the visitor's local time
    setToday(new Date().toLocaleDateString("en-CA"));
  }, []);

  return (
    <form
      action="/trips"
      method="GET"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_0.8fr_auto] lg:items-end"
    >
      {/* From */}
      <div>
        <label htmlFor="origin" className={labelStyle}>
          From
        </label>
        <div className={`mt-2 ${fieldWrap}`}>
          <MapPin size={18} className="shrink-0 text-brand-primary" />
          <input
            id="origin"
            name="origin"
            type="text"
            list="city-list"
            placeholder="Leaving from"
            required
            autoComplete="off"
            className={inputStyle}
          />
        </div>
      </div>

      {/* To */}
      <div>
        <label htmlFor="destination" className={labelStyle}>
          To
        </label>
        <div className={`mt-2 ${fieldWrap}`}>
          <MapPin size={18} className="shrink-0 text-brand-primary" />
          <input
            id="destination"
            name="destination"
            type="text"
            list="city-list"
            placeholder="Going to"
            required
            autoComplete="off"
            className={inputStyle}
          />
        </div>
      </div>

      {/* Departure date */}
      <div>
        <label htmlFor="date" className={labelStyle}>
          Departure date
        </label>
        <div className={`mt-2 ${fieldWrap}`}>
          <CalendarDays size={18} className="shrink-0 text-brand-primary" />
          <input
            id="date"
            name="date"
            type="date"
            required
            min={today || undefined}
            className={inputStyle}
          />
        </div>
      </div>

      {/* Passengers */}
      <div>
        <label htmlFor="passengers" className={labelStyle}>
          Passengers
        </label>
        <div className={`mt-2 ${fieldWrap}`}>
          <Users size={18} className="shrink-0 text-brand-primary" />
          <select
            id="passengers"
            name="passengers"
            defaultValue="1"
            className={`${inputStyle} cursor-pointer`}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "passenger" : "passengers"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="inline-flex h-[50px] items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition hover:brightness-110 sm:col-span-2 lg:col-span-1"
      >
        <Search size={18} />
        Search trips
      </button>

      {/* City suggestions (typing is still allowed) */}
      <datalist id="city-list">
        {cities.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>
    </form>
  );
}