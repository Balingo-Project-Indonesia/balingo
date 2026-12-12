import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import type { Aksara } from "@/app/belajar/aksara";

type Direction = "previous" | "next";

const COPY: Record<Direction, { target: string; none: string }> = {
  previous: { target: "Aksara sebelumnya", none: "Tidak ada aksara sebelumnya" },
  next: { target: "Aksara berikutnya", none: "Tidak ada aksara berikutnya" },
};

const SHAPE_CLASS = "flex size-14 items-center justify-center rounded-full md:size-32";
const ENABLED_CLASS =
  "bg-step-button text-step-button-foreground shadow-[0_4px_0_var(--step-button-edge)] md:shadow-[0_8px_0_var(--step-button-edge)]";
// Solid grey instead of a faded yellow, so the card edge does not show through it.
const DISABLED_CLASS =
  "bg-muted text-muted-foreground shadow-[0_4px_0_var(--card-edge)] md:shadow-[0_8px_0_var(--card-edge)]";

// Round coin buttons on the flashcard's edges. At either end of the list the missing
// direction is a disabled button rather than a link that wraps around.
export function StepButton({
  direction,
  target,
  lessonSlug,
}: {
  direction: Direction;
  target: Aksara | undefined;
  lessonSlug: string;
}) {
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  const icon = <Icon aria-hidden="true" strokeWidth={3.5} className="size-8 md:size-18" />;

  if (!target) {
    return (
      <button type="button" disabled aria-label={COPY[direction].none} className={`${SHAPE_CLASS} ${DISABLED_CLASS}`}>
        {icon}
      </button>
    );
  }

  return (
    <Link
      href={`/belajar/${lessonSlug}/materi/${target.id}`}
      aria-label={`${COPY[direction].target}: ${target.latin}`}
      className={`${SHAPE_CLASS} ${ENABLED_CLASS} transition hover:brightness-105 focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none motion-safe:active:translate-y-1`}
    >
      {icon}
    </Link>
  );
}
