import Image from "next/image";
import { MapPin } from "lucide-react";

export default function PhotoOrFallback({
  src,
  alt,
  sizes,
  className = "",
  icon: Icon = MapPin,
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized={src.endsWith(".svg")}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-primary/30 via-brand-primary/10 to-surface">
      <Icon size={56} strokeWidth={1.25} className="text-brand-primary/40" />
    </div>
  );
}