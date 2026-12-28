"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogIn, UserPlus, LogOut, User, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ProfileMenu from "./ProfileMenu";
import NotificationMenu from "./NotificationMenu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Find trips", href: "/trips" },
  { label: "Travel Guide", href: "/travel-guide" },
  { label: "My bookings", href: "/my-bookings" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // TEMPORARY: replace with real auth later (AuthContext + Spring Boot login).
  // Set `user` to null to see the Sign in / Create account buttons.
  const user = { name: "Mony", email: "mony@example.com" };
  const handleLogout = () => console.log("logout");

  // Detect scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu when the page changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 transition-all duration-300 sm:px-6 ${
        scrolled ? "pt-2" : "pt-4"
      }`}
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Pill */}
        <div
          className={`flex items-center justify-between rounded-2xl px-5 transition-all duration-300 md:grid md:grid-cols-[1fr_auto_1fr] ${
            scrolled
              ? "h-[60px] bg-white/85 shadow-[0_8px_30px_rgba(23,59,58,0.12)] ring-1 ring-border backdrop-blur-xl"
              : "h-[68px] bg-white shadow-[0_4px_20px_rgba(23,59,58,0.06)]"
          }`}
        >
          {/* Left: logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Center: links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-surface text-brand-primary"
                    : "text-text-primary hover:bg-surface hover:text-brand-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: notifications + profile, or auth buttons */}
          <div className="hidden items-center justify-end gap-2 md:flex">
            {user ? (
              <>
                <NotificationMenu />
                <ProfileMenu user={user} onLogout={handleLogout} />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-4 py-2 text-[15px] font-medium text-text-primary transition-colors hover:bg-surface hover:text-brand-primary"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="rounded-[var(--radius-button)] bg-brand-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  Create account
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-brand-navy hover:bg-surface md:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown card */}
        {open && (
          <div className="mt-2 rounded-2xl bg-white p-4 shadow-[0_8px_30px_rgba(23,59,58,0.12)] ring-1 ring-border md:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2.5 text-[15px] font-medium ${
                    isActive(link.href)
                      ? "bg-surface text-brand-primary"
                      : "text-text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {user ? (
              <div className="mt-4 border-t border-border pt-4">
                <p className="px-3 text-sm font-semibold text-brand-navy">{user.name}</p>
                <p className="mb-2 px-3 text-xs text-text-secondary">{user.email}</p>
                <Link
                  href="/profile"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-text-primary"
                >
                  <User size={18} />
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] font-medium text-danger"
                >
                  <LogOut size={18} />
                  Log out
                </button>
              </div>
            ) : (
              <div className="mt-4 flex gap-3">
                <Link
                  href="/login"
                  className="flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] border border-border px-4 py-2.5 text-sm font-semibold text-brand-navy"
                >
                  <LogIn size={18} />
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="flex flex-1 items-center justify-center gap-2 rounded-[var(--radius-button)] bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <UserPlus size={18} />
                  Create account
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}