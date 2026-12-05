"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { isCurrentSection, NAV_ITEMS } from "./nav-items";

// Desktop only; below md the BottomNav and the navbar take over.
export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="none"
      // Pinned to the viewport while the lesson list scrolls; it scrolls away only with the footer.
      className="sticky top-0 hidden h-svh self-start shadow-[16px_0_32px_-12px_rgb(0_0_0/0.08)] md:flex"
    >
      <SidebarHeader className="p-0 pt-20 pl-18.25">
        <Link
          href="/"
          aria-label="Balingo, ke beranda"
          className="w-fit rounded-md text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Logo className="h-9.25 w-auto" />
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex-none pt-14 pr-9 pl-12">
        <nav aria-label="Menu utama">
          <SidebarMenu className="gap-7">
            {NAV_ITEMS.map(({ label, href, icon }) => {
              const isActive = isCurrentSection(pathname, href);

              return (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    size="lg"
                    isActive={isActive}
                    className="gap-7 rounded-lg border-2 border-transparent bg-background px-4 text-xl font-bold tracking-wide uppercase hover:bg-sidebar-accent/50 data-active:font-bold data-[active=true]:border-sidebar-active-border data-[active=true]:bg-sidebar-accent"
                  >
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span className="flex w-9.5 shrink-0 justify-center">
                        <Image
                          src={icon.src}
                          alt=""
                          width={icon.width}
                          height={icon.height}
                        />
                      </span>
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </nav>
      </SidebarContent>
      {/* <SidebarFooter className="mt-auto p-0">
        <Image
          src="/assets/icons/hiasan-icon.webp"
          alt=""
          width={142}
          height={198}
          className="pointer-events-none"
        />
      </SidebarFooter> */}
    </Sidebar>
  );
}
