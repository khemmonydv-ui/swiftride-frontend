"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";

// TEMPORARY sample data: later, load it from your Spring Boot API
const sampleNotifications = [
  { id: 1, title: "Booking confirmed", message: "San Francisco → Los Angeles, May 24", time: "2 min ago", read: false },
  { id: 2, title: "Trip departs tomorrow", message: "Please arrive 15 minutes early", time: "3 h ago", read: false },
  { id: 3, title: "Payment received", message: "Your payment of $52 was successful", time: "Yesterday", read: true },
];

export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(sampleNotifications);
  const ref = useRef(null);

  const unread = items.filter((n) => !n.read).length;

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-surface hover:text-brand-primary"
      >
        <Bell size={22} strokeWidth={1.75} />
        {unread > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-3 w-80 rounded-2xl bg-white shadow-[0_8px_30px_rgba(23,59,58,0.15)] ring-1 ring-border">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h3 className="font-heading text-sm font-bold">Notifications</h3>
            {unread > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                <CheckCheck size={14} />
                Mark all read
              </button>
            )}
          </div>

          <ul className="max-h-80 overflow-y-auto">
            {items.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-text-secondary">
                No notifications yet
              </li>
            ) : (
              items.map((n) => (
                <li
                  key={n.id}
                  className={`flex gap-3 border-b border-border px-4 py-3 last:border-0 ${
                    n.read ? "" : "bg-surface"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      n.read ? "bg-transparent" : "bg-brand-primary"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-brand-navy">{n.title}</p>
                    <p className="text-xs text-text-secondary">{n.message}</p>
                    <p className="mt-1 text-[11px] text-text-secondary/80">{n.time}</p>
                  </div>
                </li>
              ))
            )}
          </ul>

          <Link
            href="/notifications"
            onClick={() => setOpen(false)}
            className="block rounded-b-2xl border-t border-border px-4 py-3 text-center text-sm font-semibold text-brand-primary hover:bg-surface"
          >
            View all
          </Link>
        </div>
      )}
    </div>
  );
}