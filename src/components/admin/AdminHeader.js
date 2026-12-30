"use client";

import { useSyncExternalStore } from "react";
import { BellIcon, ChevronDownIcon } from "./Icons";

const subscribe = () => () => {};
const getToday = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });
const getServerToday = () => "";

export default function AdminHeader() {
  // Empty on the server, then today's date in the browser
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);

  return (
    <header className="flex h-20 items-center justify-between gap-4 border-b border-border bg-background px-6 md:px-8">
      <div>
        <p className="font-heading text-xl font-bold text-brand-navy">Admin dashboard</p>
        <p className="text-xs text-text-secondary">{today}</p>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" aria-label="Notifications" className="relative flex size-10 items-center justify-center rounded-xl border border-border text-brand-navy">
          <BellIcon />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-brand-accent" />
        </button>
        <span className="flex size-10 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-background">AC</span>
        <div className="hidden leading-tight sm:block">
          <p className="text-sm font-bold text-brand-navy">Alex Chen</p>
          <p className="text-xs text-text-secondary">Administrator</p>
        </div>
        <ChevronDownIcon className="size-4 text-text-secondary" />
      </div>
    </header>
  );
}