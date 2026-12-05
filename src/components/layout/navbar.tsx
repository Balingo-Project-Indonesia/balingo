import Link from "next/link";

import { Logo } from "@/components/logo";

export function Navbar() {
  return (
    <header className="border-b border-divider">
      <div className="mx-auto flex h-[88px] w-full max-w-300 items-center px-6">
        <Link
          href="/"
          aria-label="Balingo, ke beranda"
          className="rounded-md text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Logo className="h-10 w-auto sm:h-[50px]" />
        </Link>
      </div>
    </header>
  );
}
