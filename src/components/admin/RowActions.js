import { EditIcon, EyeIcon, TrashIcon } from "./Icons";

// The 3 icon buttons at the end of EVERY table row: View (eye), Edit (pencil), Delete (bin).
// Every page uses this same component, so all pages look the same.
// "aria-label" + "title" = the name that shows when you hold the mouse on the icon.
export default function RowActions({ onView, onEdit, onDelete }) {
  const base = "flex size-9 items-center justify-center rounded-[var(--radius-button)] text-text-secondary transition-colors";

  return (
    <div className="flex justify-end gap-1">
      <button type="button" onClick={onView} aria-label="View" title="View" className={`${base} hover:bg-surface hover:text-brand-navy`}>
        <EyeIcon className="size-[18px]" />
      </button>
      <button type="button" onClick={onEdit} aria-label="Edit" title="Edit" className={`${base} hover:bg-brand-primary/10 hover:text-brand-primary`}>
        <EditIcon className="size-[18px]" />
      </button>
      <button type="button" onClick={onDelete} aria-label="Delete" title="Delete" className={`${base} hover:bg-danger/10 hover:text-danger`}>
        <TrashIcon className="size-[18px]" />
      </button>
    </div>
  );
}