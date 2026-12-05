import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-navy py-10 text-white">
      <div className="container-page">

        <div className="grid gap-8 md:grid-cols-3">

          {/* Company Information */}
          <div>
            <h2 className="mb-3 text-2xl font-bold">
              SwiftRide
            </h2>

            <p className="text-sm text-gray-300">
              Your comfortable and reliable shuttle bus booking service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 font-semibold">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <Link href="/">Home</Link>
              <Link href="/trips">Find Trips</Link>
              <Link href="/my-bookings">My Bookings</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 font-semibold">
              Contact Us
            </h3>

            <p className="text-sm text-gray-300">
              Email: support@swiftride.com
            </p>
          </div>

        </div>

        <div className="mt-8 border-t border-gray-600 pt-5 text-center text-sm text-gray-300">
          © 2026 SwiftRide. All rights reserved.
        </div>

      </div>
    </footer>
  );
}