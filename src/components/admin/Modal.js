"use client";

import { useEffect } from "react";

// How wide the window is:  sm = small, md = medium (forms), lg = big (View)
const sizes = { sm: "max-w-md", md: "max-w-2xl", lg: "max-w-3xl" };

// A pop-up window.
//   <Modal title="Bus details" size="lg" onClose={() => ...}> ...content... </Modal>
export default function Modal({ title, onClose, size = "lg", children }) {
  // Press the Escape key = close the window
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    // dark background; clicking on it closes the window
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/50 p-4">
      {/* the white window (a click inside does NOT close it) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
        className={`max-h-[90vh] w-full ${sizes[size]} overflow-y-auto rounded-[var(--radius-card)] bg-background p-8 shadow-xl`}
      >
        <div className="mb-8 flex items-start justify-between gap-6">
          <h2 className="text-2xl font-extrabold text-brand-navy">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-[var(--radius-button)] border border-border px-3 py-1.5 text-sm font-bold text-text-secondary hover:bg-surface"
          >
            Close
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

// Shows "label + value" in two big columns (used in the View window).
//   <DetailGrid items={[{ label: "Plate", value: "2AB-1234" }]} />
export function DetailGrid({ items }) {
  return (
    <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-[var(--radius-button)] bg-surface px-5 py-4">
          <dt className="text-xs font-bold uppercase tracking-wide text-text-secondary">{item.label}</dt>
          <dd className="mt-1.5 text-base font-semibold text-brand-navy">{item.value || "-"}</dd>
        </div>
      ))}
    </dl>
  );
}