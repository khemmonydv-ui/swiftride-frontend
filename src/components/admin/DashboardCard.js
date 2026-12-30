export default function DashboardCard({ title, value, badge, icon: CardIcon }) {
  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-background p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-brand-primary">
          <CardIcon />
        </span>
        <span className="rounded-full bg-surface px-2 py-1 text-xs font-bold text-brand-primary">{badge}</span>
      </div>
      <p className="mt-6 text-sm text-text-secondary">{title}</p>
      <p className="font-heading text-3xl font-extrabold text-brand-navy">{value}</p>
    </div>
  );
}