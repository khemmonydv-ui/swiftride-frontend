import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import CurrentYear from "./CurrentYear";
import { contactInfo as info } from "@/lib/contactData";

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Find trips", href: "/trips" },
      { label: "Travel Guide", href: "/travel-guide" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My bookings", href: "/my-bookings" },
      { label: "Sign in", href: "/login" },
      { label: "Create account", href: "/register" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

// Same details as the Contact page (src/lib/contactData.js)
const contactItems = [
  { icon: Mail, text: info.email, href: `mailto:${info.email}` },
  { icon: Phone, text: info.phone, href: `tel:${info.phone.replace(/\s/g, "")}` },
  { icon: MapPin, text: info.address },
];

const linkClass = "text-sm text-white/70 transition-colors hover:text-white";
const headingClass = "mb-4 font-heading text-base font-bold !text-white";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="container-page grid gap-10 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr]">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo dark />
          <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/70">
            Better journeys begin here. Search trips, check available seats
            and book your shuttle bus ticket online.
          </p>
        </div>

        {/* Link groups */}
        {linkGroups.map((group) => (
          <div key={group.title}>
            <h4 className={headingClass}>{group.title}</h4>
            <ul className="space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div>
          <h4 className={headingClass}>Contact us</h4>
          <ul className="space-y-3">
            {contactItems.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-white/70">
                <Icon size={16} className="mt-0.5 shrink-0 text-brand-accent" />
                {href ? (
                  <a href={href} className="transition-colors hover:text-white">
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page py-6 text-xs text-white/50">
          &copy; <CurrentYear /> SwiftRide. All rights reserved.
        </div>
      </div>
    </footer>
  );
}