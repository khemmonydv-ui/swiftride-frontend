import { SettingsIcon } from "./Icons";

const days = ["M", "T", "W", "T", "F", "S", "S"];

export default function PerformanceCard({ target }) {
  return (
    <section className="rounded-[var(--radius-card)] border border-border bg-background p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Performance</h2>
        <button type="button" aria-label="Performance settings" className="text-text-secondary">
          <SettingsIcon className="size-4" />
        </button>
      </div>

      {/* Empty chart area, same as the Figma screen */}
      <div className="mt-6 grid h-40 grid-cols-7 items-end text-center text-xs text-text-secondary">
        {days.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-surface p-4">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Weekly target</span>
          <span className="font-bold text-brand-primary">{target}%</span>
        </div>
        <progress
          value={target}
          max="100"
          aria-label="Weekly target"
          className="mt-2 block h-2 w-full appearance-none overflow-hidden rounded-full bg-background [&::-moz-progress-bar]:bg-brand-primary [&::-webkit-progress-bar]:bg-background [&::-webkit-progress-value]:bg-brand-primary"
        />
      </div>
    </section>
  );
}