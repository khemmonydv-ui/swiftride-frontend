import { Bell, ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-border bg-white px-8 py-5">
      <div>
        <h1 className="font-heading text-2xl font-bold">Staff dashboard</h1>
        <p className="text-sm text-text-secondary">Wednesday, May 21, 2025</p>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white">
          <Bell className="h-5 w-5 text-brand-navy" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-accent" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary font-bold text-white">
            MJ
          </div>
          <div>
            <p className="font-semibold text-brand-navy">Maya Johnson</p>
            <p className="text-sm text-text-secondary">Station staff</p>
          </div>
          <ChevronDown className="h-4 w-4 text-text-secondary" />
        </div>
      </div>
    </header>
  );
}