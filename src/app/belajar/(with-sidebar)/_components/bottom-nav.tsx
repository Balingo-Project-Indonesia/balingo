"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { isCurrentSection, NAV_ITEMS } from "./nav-items";

// Mobile replacement for AppSidebar: icons only, labels stay available to screen readers.
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu utama"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-divider bg-sidebar pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto flex h-16 max-w-md items-center justify-around px-4">
        {NAV_ITEMS.map(({ label, href, icon }) => {
          const isActive = isCurrentSection(pathname, href);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className="flex h-12 w-16 items-center justify-center rounded-lg border-2 border-transparent outline-hidden hover:bg-sidebar-accent/50 focus-visible:ring-2 focus-visible:ring-sidebar-ring aria-[current=page]:border-sidebar-active-border aria-[current=page]:bg-sidebar-accent"
              >
                <Image
                  src={icon.src}
                  alt=""
                  width={icon.width}
                  height={icon.height}
                />
                <span className="sr-only">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
