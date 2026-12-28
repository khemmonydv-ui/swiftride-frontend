"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import {
  LogoIcon, OverviewIcon, BusIcon, RouteIcon, CalendarIcon,
  BookingIcon, UsersIcon, ShieldIcon, UserIcon, ArrowLeftIcon,
} from "./Icons";

// Change href here if your folder names are different
const links = [
  { label: "Overview", href: "/admin/dashboard", icon: OverviewIcon },
  { label: "Buses", href: "/admin/buses", icon: BusIcon },
  { label: "Routes", href: "/admin/routes", icon: RouteIcon },
  { label: "Schedules", href: "/admin/schedules", icon: CalendarIcon },
  { label: "Bookings", href: "/admin/bookings", icon: BookingIcon },
  { label: "Customers", href: "/admin/customers", icon: UsersIcon },
  { label: "Staff", href: "/admin/staff", icon: ShieldIcon },
  { label: "Profile", href: "/admin/profile", icon: UserIcon },
];

function NavList({ pathname }) {
  return (
    <ul className="space-y-1">
      {links.map(({ label, href, icon: LinkIcon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${
                active
                  ? "bg-brand-primary text-background"
                  : "text-background/60 hover:bg-background/10 hover:text-background"
              }`}
            >
              <LinkIcon className="size-4" />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Reads the current address. It must be inside <Suspense> because admin pages are dynamic.
function ActiveNavList() {
  const pathname = usePathname();
  return <NavList pathname={pathname} />;
}

export default function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto bg-brand-navy lg:flex">
      <div className="flex items-center gap-3 px-6 py-6">
        <span className="flex size-10 items-center justify-center rounded-xl bg-background text-brand-primary">
          <LogoIcon />
        </span>
        <span className="font-heading text-xl font-bold text-background">SwiftRide</span>
      </div>

      <nav className="flex-1 px-4 pt-6">
        <p className="px-3 pb-4 text-xs font-bold tracking-widest text-background/40">MANAGEMENT</p>
        <Suspense fallback={<NavList pathname="" />}>
          <ActiveNavList />
        </Suspense>
      </nav>

      <div className="border-t border-background/10 p-4">
        <Link href="/" className="flex items-center gap-3 px-3 py-2 text-sm font-semibold text-background/60 hover:text-background">
          <ArrowLeftIcon className="size-4" />
          Back to website
        </Link>
      </div>
    </aside>
  );
}