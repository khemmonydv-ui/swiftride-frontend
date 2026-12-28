import Link from "next/link";
import { TriangleAlert } from "lucide-react";

export default function InvalidBooking({
  title = "We couldn't find that trip",
  message = "The link may be old or incomplete. Please search again.",
  href = "/trips",
  action = "Back to trips",
}) {
  return (
    <div className="min-h-screen bg-background px-4 pt-40">
      <div className="mx-auto max-w-md rounded-2xl border border-black/5 bg-white px-6 py-12 text-center shadow-sm">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-600">
          <TriangleAlert size={26} />
        </span>
        <h1 className="mt-4 text-xl font-extrabold text-brand-navy">{title}</h1>
        <p className="mt-2 text-sm text-text-secondary">{message}</p>
        <Link
          href={href}
          className="mt-6 inline-flex rounded-xl bg-brand-primary px-6 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          {action}
        </Link>
      </div>
    </div>
  );
}