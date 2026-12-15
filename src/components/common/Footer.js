import Link from "next/link";
import Logo from "./Logo";

const columns = [
  {
    title: "Travel",
    links: [
      { label: "Find trips", href: "/trips" },
      { label: "My bookings", href: "/my-bookings" },
      { label: "Travel guide", href: "/travel-guide" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "For teams",
    links: [
      { label: "Staff portal", href: "/staff" },
      { label: "Admin portal", href: "/admin" },
      { label: "Partner with us", href: "/partner" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="container-page grid gap-10 pb-12 pt-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/70">
            Better journeys begin here. Comfortable, reliable shuttle travel
            across the country.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="mb-4 font-heading text-base font-bold !text-white">
              {col.title}
            </h4>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-6 text-xs text-white/50">
          © {new Date().getFullYear()} SwiftRide. All rights reserved.
        </div>
      </div>
    </footer>
  );
}