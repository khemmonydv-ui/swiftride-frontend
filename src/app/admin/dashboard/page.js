import Link from "next/link";
import DashboardCard from "../../../components/admin/DashboardCard";
import RecentBookings from "../../../components/admin/RecentBookings";
import PerformanceCard from "../../../components/admin/PerformanceCard";
import { DollarIcon, BookingIcon, BusIcon, UsersIcon, PlusIcon } from "../../../components/admin/Icons";

// Sample data. Replace with data from your backend later.
const stats = [
  { title: "Revenue", value: "$48,290", badge: "+12.5%", icon: DollarIcon },
  { title: "Bookings", value: "1,284", badge: "+8.2%", icon: BookingIcon },
  { title: "Active buses", value: "42", badge: "2 in service", icon: BusIcon },
  { title: "Customers", value: "8,492", badge: "+14.1%", icon: UsersIcon },
];

const bookings = [
  { id: "SR-00004", route: "Phnom Penh → Battambang", passenger: "Srey Neang Lim", time: "6:30 AM", status: "Confirmed" },
  { id: "SR-00003", route: "Phnom Penh → Kampot", passenger: "Vanna Kim", time: "1:00 PM", status: "Pending" },
  { id: "SR-00002", route: "Phnom Penh → Sihanoukville", passenger: "Dara Sok", time: "8:30 AM", status: "Checked in" },
  { id: "SR-00001", route: "Phnom Penh → Siem Reap", passenger: "Sokha Chan", time: "7:00 AM", status: "Confirmed" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-text-secondary">Good morning, Alex</p>
          <h1 className="text-2xl font-extrabold md:text-3xl">Here’s what’s happening today.</h1>
        </div>
        <Link href="/admin/schedules" className="flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-3 text-sm font-bold text-background hover:opacity-90">
          <PlusIcon className="size-4" /> New schedule
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <DashboardCard key={stat.title} {...stat} />
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[3fr_2fr]">
        <RecentBookings bookings={bookings} />
        <PerformanceCard target={84} />
      </div>
    </div>
  );
}