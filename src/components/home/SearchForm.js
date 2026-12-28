"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  CalendarDays,
  Users,
  Search,
  ChevronDown,
  Check,
} from "lucide-react";

const groups = [
  {
    label: "Popular",
    items: [
      "Phnom Penh",
      "Siem Reap",
      "Sihanoukville",
      "Kampot",
      "Battambang",
      "Kep",
    ],
  },
  {
    label: "Provinces",
    items: [
      "Banteay Meanchey",
      "Kampong Cham",
      "Kampong Chhnang",
      "Kampong Speu",
      "Kampong Thom",
      "Kandal",
      "Koh Kong",
      "Kratie",
      "Mondulkiri",
      "Oddar Meanchey",
      "Pailin",
      "Preah Vihear",
      "Prey Veng",
      "Pursat",
      "Ratanakiri",
      "Stung Treng",
      "Svay Rieng",
      "Takeo",
      "Tbong Khmum",
    ],
  },
  {
    label: "Towns & border crossings",
    items: [
      "Anlong Veng",
      "Banlung",
      "Bavet",
      "Chhlong",
      "Poipet",
      "Sen Monorom",
      "Tbeng Meanchey",
    ],
  },
  {
    label: "Nature & tourist spots",
    items: [
      "Bokor Mountain",
      "Chi Phat",
      "Kirirom National Park",
      "Sambor Prei Kuk",
    ],
  },
  {
    label: "Islands",
    items: [
      "Koh Rong",
      "Koh Rong Samloem",
      "Koh Sdach",
      "Koh Ta Kiev",
      "Koh Tonsay (Rabbit Island)",
      "Koh Russey (Bamboo Island)",
    ],
  },
];

const fieldWrap =
  "flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 transition focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/15";

const inputStyle =
  "w-full bg-transparent text-sm font-semibold text-brand-navy focus:outline-none";

const labelStyle =
  "text-[11px] font-bold uppercase tracking-wider text-text-secondary";

function PlaceSelect({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  exclude,
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // Close the dropdown when clicking outside.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function choose(place) {
    onChange(place);
    setOpen(false);
  }

  return (
    <div ref={wrapRef} className="relative">
      <label htmlFor={id} className={labelStyle}>
        {label}
      </label>

      {/* Sends the selected location with the search request.
          No readOnly here: browsers skip "required" on readOnly inputs. */}
      <input
        type="text"
        name={name}
        value={value}
        onChange={() => {}}
        required
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 opacity-0"
      />

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((previous) => !previous)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
          }
        }}
        className={`mt-2 w-full text-left ${fieldWrap} ${
          open ? "border-brand-primary ring-2 ring-brand-primary/15" : ""
        }`}
      >
        <MapPin size={18} className="shrink-0 text-brand-primary" />

        <span
          className={`flex-1 truncate text-sm font-semibold ${
            value ? "text-brand-navy" : "text-text-secondary"
          }`}
        >
          {value || placeholder}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-text-secondary transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={`Choose ${label.toLowerCase()}`}
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-black/5 bg-white py-2 shadow-lg"
        >
          {groups.map((group) => (
            <div key={group.label}>
              <p className="px-4 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                {group.label}
              </p>

              {group.items.map((place) => {
                const disabled = place === exclude;
                const selected = place === value;

                return (
                  <button
                    key={place}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    disabled={disabled}
                    onClick={() => choose(place)}
                    className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
                      disabled
                        ? "cursor-not-allowed text-text-secondary/40"
                        : "text-brand-navy hover:bg-surface"
                    } ${
                      selected
                        ? "bg-surface font-semibold text-brand-primary"
                        : ""
                    }`}
                  >
                    {place}

                    {selected && <Check size={16} />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchForm({ defaults = {}, dateRequired = true }) {
  const [origin, setOrigin] = useState(defaults.origin || "");
  const [destination, setDestination] = useState(defaults.destination || "");
  const [today, setToday] = useState("");

  // Calculate today's date in the visitor's local time.
  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA"));
  }, []);

  function handleOriginChange(value) {
    setOrigin(value);

    // Prevent selecting the same place for both locations.
    if (value === destination) {
      setDestination("");
    }
  }

  function handleDestinationChange(value) {
    setDestination(value);
  }

  return (
    <form
      action="/trips"
      method="GET"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_0.8fr_auto] lg:items-end"
    >
      {/* From */}
      <PlaceSelect
        id="origin"
        name="origin"
        label="From"
        placeholder="Leaving from"
        value={origin}
        onChange={handleOriginChange}
        exclude={destination}
      />

      {/* To */}
      <PlaceSelect
        id="destination"
        name="destination"
        label="To"
        placeholder="Going to"
        value={destination}
        onChange={handleDestinationChange}
        exclude={origin}
      />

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
            required={dateRequired}
            defaultValue={defaults.date || ""}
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
            defaultValue={defaults.passengers || "1"}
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

      {/* Search button */}
      <button
        type="submit"
        className="inline-flex h-[50px] items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition hover:brightness-110 sm:col-span-2 lg:col-span-1"
      >
        <Search size={18} />
        Search trips
      </button>
    </form>
  );
}