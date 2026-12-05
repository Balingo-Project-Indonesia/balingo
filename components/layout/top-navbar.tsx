import Image from "next/image";
import Link from "next/link";
import { LANDING_ASSETS } from "@/lib/assets";

/**
 * Top navigation bar displaying the primary Balingo wordmark with a 44x44px touch target.
 */
export function TopNavbar() {
  return (
    <header className="relative z-10 border-b border-balingo-divider">
      <div className="mx-auto flex h-18 max-w-288 items-center px-5 sm:h-[89px] sm:px-8 lg:px-6">
        <Link
          href="/"
          aria-label="Beranda Balingo"
          className="inline-flex min-h-11 min-w-11 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-balingo-green focus-visible:ring-offset-2"
        >
          <Image
            src={LANDING_ASSETS.logoGreen}
            alt="Balingo"
            width={171}
            height={52}
            priority
            className="h-9 w-auto sm:h-11 lg:h-12.5"
          />
        </Link>
      </div>
    </header>
  );
}
