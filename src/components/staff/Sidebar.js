"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  FileText,
  Ticket,
  Route,
  ArrowLeft,
  UserRound,
} from "lucide-react";

const links = [
  { name: "Overview", href: "/staff", icon: LayoutGrid },
  { name: "Bookings", href: "/staff/bookings", icon: FileText },
  { name: "Ticket verification", href: "/staff/tickets", icon: Ticket },
  { name: "Routes", href: "/staff/routes", icon: Route },
  { name: "Profile", href: "/staff/profile", icon: UserRound },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-72 flex-col bg-brand-navy text-white">
      {/* Logo */}
      <div className="flex items-center gap-3 px-8 py-8">
        {/* <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
          <Play className="h-6 w-6 text-brand-primary" />
        </div> */}
        <span className="font-heading text-2xl font-bold">SwiftRide</span>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 pt-6">
        <p className="mb-4 px-4 text-xs font-semibold tracking-widest text-white/50">
          OPERATIONS
        </p>

        <div className="space-y-2">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 font-medium transition ${
                  active
                    ? "bg-brand-primary text-white"
                    : "text-white/70 hover:bg-white/10"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Back */}
      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          className="flex items-center gap-4 rounded-xl px-4 py-3 text-white/70 hover:bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to website
        </Link>
      </div>
    </aside>
  );
}