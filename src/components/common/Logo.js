import Link from "next/link";
import Image from "next/image";


export default function Logo ({ dark = false }) {
        return (
                    <Link href="/" aria-label="SwiftRide home" className="flex items-center">
      <Image
        src="/images/swift-ride.png"
        alt="SwiftRide"
        width={230}
        height={30}
        priority
        className={`h-6 w-auto ${dark ? "brightness-0 invert" : ""}`}
      />
    </Link>
        );
}