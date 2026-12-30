import Link from "next/link";
import { PlusIcon } from "./Icons";

export default function PageHeader({ title, description, actionLabel, actionHref }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold md:text-3xl">{title}</h1>
        <p className="mt-1 text-text-secondary">{description}</p>
      </div>

      {actionLabel && (
        <Link
          href={actionHref}
          className="flex items-center gap-2 rounded-[var(--radius-button)] bg-brand-primary px-5 py-3 text-sm font-bold text-background hover:opacity-90"
        >
          <PlusIcon className="size-4" /> {actionLabel}
        </Link>
      )}
    </div>
  );
}