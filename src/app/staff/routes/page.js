import { MapPin, Clock, ArrowRight } from "lucide-react";

const routes = [
  { id: 1, from: "SFO", to: "LAX", duration: "6h 30m", departures: 8, status: "Active" },
  { id: 2, from: "LAX", to: "SFO", duration: "6h 30m", departures: 6, status: "Active" },
  { id: 3, from: "SFO", to: "SAN", duration: "8h 10m", departures: 3, status: "Active" },
  { id: 4, from: "SAN", to: "LAX", duration: "2h 15m", departures: 0, status: "Paused" },
];

export default function RoutesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-3xl font-bold">Routes</h2>
        <p className="text-text-secondary">All available routes</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {routes.map((r) => (
          <div
            key={r.id}
            className="rounded-2xl border border-border bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface">
                <MapPin className="h-6 w-6 text-brand-primary" />
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  r.status === "Active"
                    ? "bg-green-100 text-success"
                    : "bg-amber-100 text-warning"
                }`}
              >
                {r.status}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3 font-heading text-2xl font-bold text-brand-navy">
              {r.from} <ArrowRight className="h-5 w-5 text-text-secondary" /> {r.to}
            </div>

            <div className="mt-4 flex items-center justify-between text-text-secondary">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {r.duration}
              </span>
              <span>{r.departures} departures today</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}