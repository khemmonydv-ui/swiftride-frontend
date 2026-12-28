import { Armchair, BusFront, CalendarDays } from "lucide-react";
import PhotoOrFallback from "@/components/home/PhotoOrFallback";
import { formatDate } from "@/lib/format";
import { getTripImage } from "@/lib/tripImages";

export default function BookingSummary({ trip, date, seats = [], children }) {
  const total = trip.price * seats.length;
  const photo = getTripImage(trip);

  return (
    <aside className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm lg:sticky lg:top-28">
      {photo && (
        <div className="relative h-36 overflow-hidden">
          <PhotoOrFallback
            src={photo.src}
            alt={photo.place}
            sizes="340px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <p className="absolute bottom-3 left-4 text-lg font-extrabold text-white">
            {trip.origin} to {trip.destination}
          </p>
        </div>
      )}

      <div className="p-5">
        <h2 className="text-base font-extrabold text-brand-navy">
          Booking summary
        </h2>

        <div className="mt-4 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
            <BusFront size={20} />
          </span>
          <div>
            <p className="text-sm font-bold text-brand-navy">SwiftRide</p>
            <p className="text-xs text-text-secondary">{trip.busType}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-center gap-3 border-t border-black/5 pt-5">
          <div>
            <p className="text-lg font-extrabold text-brand-navy">
              {trip.departureTime}
            </p>
            <p className="text-xs text-text-secondary">{trip.origin}</p>
          </div>
          <div className="flex items-center">
            <span className="h-px flex-1 bg-black/15" />
          </div>
          <div className="text-right">
            <p className="text-lg font-extrabold text-brand-navy">
              {trip.arrivalTime}
            </p>
            <p className="text-xs text-text-secondary">{trip.destination}</p>
          </div>
        </div>

        <ul className="mt-5 space-y-3 text-sm">
          <li className="flex items-center gap-2 text-text-secondary">
            <CalendarDays size={16} className="text-brand-primary" />
            {date ? formatDate(date) : "Date not selected"}
          </li>
          <li className="flex items-start gap-2 text-text-secondary">
            <Armchair
              size={16}
              className="mt-0.5 shrink-0 text-brand-primary"
            />
            {seats.length > 0 ? (
              <span>
                Seat{seats.length > 1 ? "s" : ""}:{" "}
                <span className="font-semibold text-brand-navy">
                  {seats.join(", ")}
                </span>
              </span>
            ) : (
              <span>No seat selected yet</span>
            )}
          </li>
        </ul>

        <div className="mt-5 space-y-2 border-t border-dashed border-black/10 pt-5 text-sm">
          <div className="flex justify-between text-text-secondary">
            <span>
              ${trip.price.toFixed(2)} × {seats.length}{" "}
              {seats.length === 1 ? "seat" : "seats"}
            </span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="font-bold text-brand-navy">Total</span>
            <span className="text-2xl font-extrabold text-brand-primary">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {children && <div className="mt-5">{children}</div>}
      </div>
    </aside>
  );
}