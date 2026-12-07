import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Sticky so learners deep in a long level path can leave without scrolling back up.
export function BackLink() {
  return (
    <Link
      href="/belajar"
      className="sticky top-3 z-10 flex h-12 items-center gap-3 rounded-xl bg-back-bar px-5 text-base font-bold text-white shadow-md transition hover:brightness-110 focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none md:top-6 md:h-14 md:text-lg"
    >
      <ArrowLeft aria-hidden="true" className="size-5" />
      Kembali<span className="sr-only"> ke daftar pelajaran</span>
    </Link>
  );
}
