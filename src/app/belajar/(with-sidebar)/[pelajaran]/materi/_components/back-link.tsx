import { ArrowLeft } from "lucide-react";
import Link from "next/link";

// Materi comes before the level path in the flow, so going back leads to the lesson list.
export function BackLink() {
  return (
    <div className="border-b-2 border-border pb-2">
      <Link
        href="/belajar"
        className="inline-flex min-h-11 items-center gap-3 rounded-lg pr-2 text-base font-semibold text-muted-foreground transition hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none md:text-lg"
      >
        <ArrowLeft aria-hidden="true" className="size-6" />
        Kembali<span className="sr-only"> ke daftar pelajaran</span>
      </Link>
    </div>
  );
}
