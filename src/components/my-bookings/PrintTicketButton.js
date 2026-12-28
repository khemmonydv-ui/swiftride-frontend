"use client";

export default function PrintTicketButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 print:hidden"
    >
      Download / Print ticket
    </button>
  );
}