"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Find trips", href: "/trips" },
  { label: "My bookings", href: "/my-bookings" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  {/* Right: buttons (justify-end pushes them to the right edge) */}
  <div className="hidden items-center justify-end gap-2 md:flex">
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
  </div>

  {/* Mobile toggle (hidden on desktop) */}
  <button
    type="button"
    onClick={() => setOpen(!open)}
    aria-label="Toggle menu"
    aria-expanded={open}
    className="flex h-10 w-10 items-center justify-center rounded-lg text-brand-navy hover:bg-surface md:hidden"
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
    </svg>
  </button>
</div>
-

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
            <div className="mt-4 flex gap-3">
              <Link href="/login"
                className="flex-1 rounded-[var(--radius-button)] border border-border px-4 py-2.5 text-center text-sm font-semibold text-brand-navy">
                Sign in
              </Link>
              <Link href="/register"
                className="flex-1 rounded-[var(--radius-button)] bg-brand-primary px-4 py-2.5 text-center text-sm font-semibold text-white">
                Create account
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}