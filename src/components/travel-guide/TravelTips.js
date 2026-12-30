import { travelTips } from "@/lib/destinationsData";

export default function TravelTips({ tips = travelTips }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {tips.map((tip, index) => (
        <div key={tip.title} className="rounded-2xl border border-border bg-background p-6">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-sm font-bold text-brand-primary">
            {index + 1}
          </span>
          <h3 className="mt-4 text-lg font-bold">{tip.title}</h3>
          <p className="mt-2 text-sm text-text-secondary">{tip.text}</p>
        </div>
      ))}
    </div>
  );
}