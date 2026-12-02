import type { CSSProperties, ReactNode } from "react";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { AppSidebar } from "./app-sidebar";
import { BottomNav } from "./bottom-nav";

// Sidebar width measured from the reference design (348px).
const SIDEBAR_SIZES: CSSProperties & Record<`--${string}`, string> = {
  "--sidebar-width": "21.75rem",
};

export function LearnShell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider
      style={SIDEBAR_SIZES}
      className="min-h-0 flex-1 md:min-h-[36rem]"
    >
      <AppSidebar />
      {/* Bottom padding keeps content clear of the fixed BottomNav on mobile. */}
      <SidebarInset className="min-w-0 bg-transparent pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        {children}
      </SidebarInset>
      <BottomNav />
    </SidebarProvider>
  );
}
