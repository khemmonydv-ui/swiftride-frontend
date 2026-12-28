// The 3 buttons at the end of EVERY table row: View, Edit, Delete.
// Every page uses this same component, so all pages look the same.
export default function RowActions({ onView, onEdit, onDelete }) {
  const base = "rounded-[var(--radius-button)] border px-3 py-1.5 text-xs font-bold";

  return (
    <div className="flex justify-end gap-2">
      <button type="button" onClick={onView} className={`${base} border-border text-brand-navy hover:bg-surface`}>
        View
      </button>
      <button type="button" onClick={onEdit} className={`${base} border-brand-primary/40 text-brand-primary hover:bg-brand-primary/5`}>
        Edit
      </button>
      <button type="button" onClick={onDelete} className={`${base} border-danger/40 text-danger hover:bg-danger/5`}>
        Delete
      </button>
    </div>
  );
}