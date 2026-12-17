import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

import { Logo } from "@/components/logo";

type NavbarProps = {
  // Pins the navbar to the top of the viewport; it then needs a solid background.
  sticky?: boolean;
  // Content on the right. The logo comes first, so its position never depends on it.
  action?: ReactNode;
};

export function Navbar({ sticky = false, action }: NavbarProps) {
  return (
    <header className={cn("border-b border-divider", sticky && "sticky top-0 z-50 bg-background")}>
      <div className="mx-auto flex h-[88px] w-full max-w-300 items-center justify-between gap-4 px-6">
        <Link
          href="/"
          aria-label="Balingo, ke beranda"
          className="rounded-md text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Logo className="h-10 w-auto sm:h-[50px]" />
        </Link>
        {action}
      </div>
    </header>
  );
}
