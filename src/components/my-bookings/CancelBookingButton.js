"use client";

import { useState } from "react";
import { getRefundInfo } from "@/lib/bookingsData";

export default function CancelBookingButton({ booking }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [refund, setRefund] = useState(null);

  // The refund depends on the current time, so calculate it on click, not during render
  function handleOpen() {
    setRefund(getRefundInfo(booking));
    setOpen(true);
  }

  async function handleConfirm() {
    setLoading(true);
    // TODO: call the Spring Boot API, e.g. PATCH /api/bookings/{id}/cancel
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setOpen(false);
    setDone(true);
  }

  if (done && refund) {
    return (
      <div className="rounded-xl bg-success/10 p-4 text-sm font-medium text-success">
        Your cancellation request for {booking.reference} was submitted. {refund.label}: ${refund.amount}.
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleOpen}
        className="rounded-lg border border-danger px-4 py-2 text-sm font-semibold text-danger transition hover:bg-danger/10"
      >
        Cancel booking
      </button>

      {open && refund && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-background p-6 shadow-xl">
            <h3 className="text-xl font-bold">Cancel this booking?</h3>
            <p className="mt-3 text-text-secondary">
              Booking <span className="font-semibold text-text-primary">{booking.reference}</span> will be
              cancelled.
            </p>
            <p className="mt-2 text-text-secondary">
              Refund: <span className="font-semibold text-text-primary">{refund.label}</span> (${refund.amount})
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                disabled={loading}
                className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-surface"
              >
                Keep booking
              </button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="rounded-lg bg-danger px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {loading ? "Cancelling..." : "Yes, cancel"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}