"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CircleUserRound, Ticket, User, LogOut } from "lucide-react";

export default function ProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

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

  const itemClass =
    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface hover:text-brand-primary";

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open profile menu"
        aria-expanded={open}
        className="flex h-10 w-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-surface hover:text-brand-primary"
      >
        <CircleUserRound size={28} strokeWidth={1.75} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-3 w-60 rounded-2xl bg-white p-2 shadow-[0_8px_30px_rgba(23,59,58,0.15)] ring-1 ring-border">
          <div className="border-b border-border px-3 py-3">
            <p className="text-sm font-semibold text-brand-navy">{user.name}</p>
            <p className="truncate text-xs text-text-secondary">{user.email}</p>
          </div>

          <div className="py-2">
            <Link href="/my-bookings" onClick={() => setOpen(false)} className={itemClass}>
              <Ticket size={18} />
              My bookings
            </Link>
            <Link href="/profile" onClick={() => setOpen(false)} className={itemClass}>
              <User size={18} />
              Profile
            </Link>
          </div>

          <div className="border-t border-border pt-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onLogout?.();
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-danger transition-colors hover:bg-red-50"
            >
              <LogOut size={18} />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}