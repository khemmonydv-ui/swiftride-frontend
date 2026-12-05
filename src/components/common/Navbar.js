import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-border bg-white">
      <nav className="container-page flex h-20 items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-brand-navy">
          SwiftRide
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-text-secondary hover:text-brand-primary">
            Home
          </Link>

          <Link href="/trips" className="text-text-secondary hover:text-brand-primary">
            Find Trips
          </Link>

          <Link href="/my-bookings" className="text-text-secondary hover:text-brand-primary">
            My Bookings
          </Link>
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-brand-navy"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-brand-primary px-4 py-2 text-white hover:opacity-90"
          >
            Register
          </Link>
        </div>

      </nav>
    </header>
  );
}