import Image from "next/image";
import Link from "next/link";
import { LANDING_ASSETS } from "@/lib/assets";

/**
 * Top navigation bar displaying the primary Balingo wordmark with a 44x44px touch target.
 */
export function TopNavbar() {
  return (
    <header className="relative z-10 border-b border-[#AFA9A9]">
      <div className="mx-auto flex h-[72px] max-w-[1152px] items-center px-5 sm:h-[89px] sm:px-8 lg:px-6">
        <Link
          href="/"
          aria-label="Beranda Balingo"
          className="inline-flex min-h-[44px] min-w-[44px] items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#609E39] focus-visible:ring-offset-2"
        >
          <Image
            src={LANDING_ASSETS.logoGreen}
            alt="Balingo"
            width={171}
            height={52}
            priority
            className="h-9 w-auto sm:h-11 lg:h-[50px]"
          />
        </Link>
      </div>
    </header>
  );
}
