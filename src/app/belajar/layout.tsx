import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

import { LearnShell } from "./_components/learn-shell";

export default function BelajarLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      {/* On desktop the logo lives in the sidebar; mobile has no sidebar, so it keeps the navbar logo. */}
      <div className="md:hidden">
        <Navbar />
      </div>
      <LearnShell>{children}</LearnShell>
      {/* On mobile the BottomNav takes the footer's place. */}
      {/* <div className="hidden md:block">
        <Footer />
      </div> */}
    </div>
  );
}
