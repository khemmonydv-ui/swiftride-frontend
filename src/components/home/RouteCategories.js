import Link from "next/link";
import { categories } from "@/lib/homeData";

export default function RouteCategories() {
  return (
    <section className="pt-12">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {categories.map(({ icon: Icon, label }) => (
            <Link
              key={label}
              href={`/trips?type=${encodeURIComponent(label.toLowerCase())}`}
              className="group flex items-center gap-3 text-sm font-semibold text-brand-navy"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-brand-primary/10 text-brand-primary transition group-hover:bg-brand-primary group-hover:text-white">
                <Icon size={20} />
              </span>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}