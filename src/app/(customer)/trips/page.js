import Link from "next/link";
import { BusFront } from "lucide-react";
import SearchForm from "@/components/home/SearchForm";
import BookingHeader from "@/components/booking/BookingHeader";
import TripCard from "@/components/trips/TripCard";
import TripFilters from "@/components/trips/TripFilters";
import { demoTrips, busTypes } from "@/lib/tripsData";
import { formatDate } from "@/lib/format";

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Cheapest" },
  { value: "departure", label: "Earliest" },
];

export default async function TripsPage({ searchParams }) {
  const params = await searchParams;

  const origin = params?.origin || "";
  const destination = params?.destination || "";
  const date = params?.date || "";
  const passengers = params?.passengers || "";
  const departureTime = params?.departureTime || "";
  const sortBy = params?.sortBy || "recommended";
  // busType can be one value or many, so always turn it into an array
  const selectedBusTypes = [].concat(params?.busType ?? []);

  // Build a /trips URL that keeps the current search and changes only some values
  function buildUrl(overrides = {}, buses = selectedBusTypes) {
    const merged = {
      origin,
      destination,
      date,
      passengers,
      departureTime,
      sortBy,
      ...overrides,
    };
    const sp = new URLSearchParams();
    Object.entries(merged).forEach(([k, v]) => {
      if (v) sp.set(k, v);
    });
    buses.forEach((b) => sp.append("busType", b));
    const qs = sp.toString();
    return qs ? `/trips?${qs}` : "/trips";
  }

  const filteredTrips = demoTrips
    .filter((trip) => {
      const hour = Number(trip.departureTime.slice(0, 2));

      const matchesOrigin =
        !origin || trip.origin.toLowerCase() === origin.toLowerCase();
      const matchesDestination =
        !destination ||
        trip.destination.toLowerCase() === destination.toLowerCase();
      const matchesTime =
        !departureTime ||
        (departureTime === "morning" && hour < 12) ||
        (departureTime === "afternoon" && hour >= 12 && hour < 18) ||
        (departureTime === "evening" && hour >= 18);
      const matchesBus =
        selectedBusTypes.length === 0 ||
        selectedBusTypes.includes(trip.busType);
      const matchesSeats =
        !passengers || trip.availableSeats >= Number(passengers);

      return (
        matchesOrigin &&
        matchesDestination &&
        matchesTime &&
        matchesBus &&
        matchesSeats
      );
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "departure") {
        return a.departureTime.localeCompare(b.departureTime);
      }
      return 0;
    });

  const hasRoute = origin && destination;

  return (
    <div className="min-h-screen bg-background pb-20">
      <BookingHeader
        current={1}
        spaceBelow="pb-28"
        title="Find your next trip"
        subtitle="Compare buses, check prices and pick your seat in a few clicks."
      />

      <div className="container-page">
        {/* Search card overlapping the banner */}
        <div className="relative z-20 -mt-16 rounded-2xl border border-black/5 bg-white p-5 shadow-[0_20px_50px_rgba(15,23,42,0.14)] sm:p-6 lg:p-7">
          <SearchForm
            dateRequired={false}
            defaults={{ origin, destination, date, passengers }}
          />
        </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
          <TripFilters
            search={{ origin, destination, date, passengers, sortBy }}
            departureTime={departureTime}
            selectedBusTypes={selectedBusTypes}
            busTypes={busTypes}
            clearHref={buildUrl({ departureTime: "", sortBy: "" }, [])}
          />

          {/* Results */}
          <section>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-extrabold text-brand-navy sm:text-2xl">
                  {hasRoute ? `${origin} to ${destination}` : "Available trips"}
                </h2>
                <p className="mt-1 text-sm text-text-secondary">
                  {filteredTrips.length}{" "}
                  {filteredTrips.length === 1 ? "trip" : "trips"} found
                  {date ? ` · ${formatDate(date)}` : ""}
                  {passengers
                    ? ` · ${passengers} ${Number(passengers) === 1 ? "passenger" : "passengers"}`
                    : ""}
                </p>
              </div>

              {/* Sort pills */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-text-secondary">
                  Sort by
                </span>
                <div className="flex rounded-xl border border-black/5 bg-white p-1 shadow-sm">
                  {sortOptions.map((o) => (
                    <Link
                      key={o.value}
                      href={buildUrl({ sortBy: o.value })}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        sortBy === o.value
                          ? "bg-brand-primary text-white"
                          : "text-text-primary hover:bg-surface"
                      }`}
                    >
                      {o.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {filteredTrips.length > 0 ? (
                filteredTrips.map((trip) => (
                  <TripCard
                    key={trip.id}
                    trip={trip}
                    date={date}
                    passengers={passengers}
                  />
                ))
              ) : (
                <div className="rounded-2xl border border-black/5 bg-white px-6 py-16 text-center shadow-sm">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface text-text-secondary">
                    <BusFront size={28} />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-brand-navy">
                    No trips found
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-text-secondary">
                    Try another route or change your filters. You can also
                    clear the search to see every trip.
                  </p>
                  <Link
                    href="/trips"
                    className="mt-6 inline-flex rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
                  >
                    Clear search
                  </Link>
                </div>
              )}
            </div>

            <p className="mt-8 text-center text-xs text-text-secondary">
              Demo data only. Live trips, prices and seat availability will be
              loaded from the SwiftRide backend later.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}