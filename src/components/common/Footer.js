import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import CurrentYear from "./CurrentYear";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Find trips", href: "/trips" },
  { label: "My bookings", href: "/my-bookings" },
  { label: "Contact", href: "/contact" },
];

const accountLinks = [
  { label: "Sign in", href: "/login" },
  { label: "Create account", href: "/register" },
];

// TEMPORARY: replace with SwiftRide's real contact details
const contactInfo = [
  { icon: Mail, text: "support@swiftride.com", href: "mailto:support@swiftride.com" },
  { icon: Phone, text: "+41 00 000 00 00", href: "tel:+41000000000" },
  { icon: MapPin, text: "Zurich, Switzerland" },
];

const linkClass = "text-sm text-white/60 transition-colors hover:text-white";
const headingClass = "mb-4 font-heading text-base font-bold !text-white";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="container-page grid gap-10 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
        {/* Brand */}
        <div>
          <Logo dark />
          <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/70">
            Better journeys begin here. Search trips, check available seats
            and book your shuttle bus ticket online.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className={headingClass}>Quick links</h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h4 className={headingClass}>Account</h4>
          <ul className="space-y-3">
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className={headingClass}>Contact us</h4>
          <ul className="space-y-3">
            {contactInfo.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-white/60">
                <Icon size={16} className="mt-0.5 shrink-0 text-white " />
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
          &copy; <CurrentYear /> SwiftRide. All right reserved.
        </div>
      </div>
    </footer>
  );
}