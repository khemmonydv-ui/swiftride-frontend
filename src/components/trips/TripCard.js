import Link from "next/link";
import {
  ArrowRight,
  Armchair,
  BusFront,
  GlassWater,
  MapPin,
  Plug,
  Snowflake,
  Wifi,
} from "lucide-react";
import PhotoOrFallback from "@/components/home/PhotoOrFallback";
import { getTripImage } from "@/lib/tripImages";

const amenityMap = {
  wifi: { label: "Wi-Fi", icon: Wifi },
  ac: { label: "Air-con", icon: Snowflake },
  usb: { label: "USB charging", icon: Plug },
  water: { label: "Free water", icon: GlassWater },
};

export default function TripCard({ trip, date, passengers }) {
  const lowSeats = trip.availableSeats <= 5;
  const photo = getTripImage(trip);

  const seatsParams = new URLSearchParams({ tripId: String(trip.id) });
  if (date) seatsParams.set("date", date);
  if (passengers) seatsParams.set("passengers", passengers);

  return (
    <article className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:shadow-lg">
      <div className="flex flex-col lg:flex-row">
        {/* Photo */}
        <div className="relative h-44 shrink-0 overflow-hidden sm:h-52 lg:h-auto lg:min-h-[220px] lg:w-56">
          {photo ? (
            <>
              <PhotoOrFallback
                src={photo.src}
                alt={photo.place}
                sizes="(max-width: 1024px) 100vw, 224px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-navy backdrop-blur">
                <MapPin size={12} className="text-brand-primary" />
                {photo.place}
              </span>
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-brand-primary/10 text-brand-primary">
              <BusFront size={36} />
            </div>
          )}
        </div>

        {/* Middle: trip details */}
        <div className="flex-1 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                <BusFront size={22} />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-navy">SwiftRide</p>
                <p className="text-xs text-text-secondary">{trip.busType}</p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                lowSeats
                  ? "bg-amber-50 text-amber-700"
                  : "bg-brand-primary/10 text-brand-primary"
              }`}
            >
              {lowSeats
                ? `Only ${trip.availableSeats} seats left`
                : `${trip.availableSeats} seats available`}
            </span>
          </div>

          {/* Timeline */}
          <div className="mt-6 grid grid-cols-[auto_1fr_auto] items-center gap-4">
            <div>
              <p className="text-2xl font-extrabold text-brand-navy">
                {trip.departureTime}
              </p>
              <p className="mt-1 text-sm text-text-secondary">{trip.origin}</p>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-xs font-medium text-text-secondary">
                {trip.duration}
              </span>
              <div className="my-1.5 flex w-full items-center">
                <span className="h-2 w-2 shrink-0 rounded-full border-2 border-brand-primary bg-white" />
                <span className="h-px flex-1 bg-black/15" />
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-primary" />
              </div>
              <span className="text-xs text-text-secondary">Direct</span>
            </div>

            <div className="text-right">
              <p className="text-2xl font-extrabold text-brand-navy">
                {trip.arrivalTime}
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                {trip.destination}
              </p>
            </div>
          </div>

          {/* Amenities */}
          <ul className="mt-5 flex flex-wrap gap-2">
            {trip.amenities.map((key) => {
              const a = amenityMap[key];
              if (!a) return null;
              const Icon = a.icon;
              return (
                <li
                  key={key}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-2.5 py-1 text-xs font-medium text-text-secondary"
                >
                  <Icon size={14} />
                  {a.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: price + action (ticket stub) */}
                <div className="flex items-center justify-between gap-4 border-t border-dashed border-black/10 bg-surface/60 p-5 sm:p-6 lg:w-56 lg:shrink-0 lg:flex-col lg:items-stretch lg:justify-center lg:border-l lg:border-t-0 lg:px-5">
          <div className="lg:text-center">
            <p className="text-xs text-text-secondary">Price per seat</p>
            <p className="text-3xl font-extrabold text-brand-primary">
              ${trip.price.toFixed(2)}
            </p>
          </div>

          <Link
            href={`/trips/seats?${seatsParams.toString()}`}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-primary px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
          >
            <Armchair size={18} />
            Select seats
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}