"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import type { MateriItem } from "@/app/belajar/aksara";

type Direction = "previous" | "next";

const DIRECTION_WORD: Record<Direction, string> = { previous: "sebelumnya", next: "berikutnya" };

// Sized against the card's container width, so the coins shrink with the card on short screens.
const SHAPE_CLASS =
  "flex size-[max(2.75rem,19cqw)] items-center justify-center rounded-full focus-visible:ring-4 focus-visible:ring-foreground focus-visible:outline-none";
const ENABLED_CLASS =
  "bg-step-button text-step-button-foreground shadow-[0_1.2cqw_0_var(--step-button-edge)] transition hover:brightness-105 motion-safe:active:translate-y-1";
// Solid grey instead of a faded yellow, so the card edge does not show through it.
const DISABLED_CLASS = "cursor-default bg-muted text-muted-foreground shadow-[0_1.2cqw_0_var(--card-edge)]";

// Each letter is its own page, so stepping mounts a new button and the focused one is gone.
// The direction just used is remembered across that client navigation, and the new page's
// button for the same direction takes focus back.
let pendingFocus: Direction | null = null;

export function StepButton({
  direction,
  target,
  locked = false,
  lessonSlug,
  itemLabel,
}: {
  direction: Direction;
  // Undefined at the end of the list, or when the neighbour is in a locked phase (`locked`).
  target: MateriItem | undefined;
  locked?: boolean;
  lessonSlug: string;
  // Noun for one item: "Aksara", "Angka".
  itemLabel: string;
}) {
  const Icon = direction === "previous" ? ChevronLeft : ChevronRight;
  const targetLabel = `${itemLabel} ${DIRECTION_WORD[direction]}`;
  const icon = <Icon aria-hidden="true" strokeWidth={3.5} className="size-1/2" />;

  function restoreFocus(node: HTMLElement | null) {
    if (node && pendingFocus === direction) {
      pendingFocus = null;
      node.focus();
    }
  }

  if (!target) {
    // aria-disabled instead of disabled keeps it focusable, so focus restored here
    // at the first or last letter is not dropped.
    return (
      <button
        ref={restoreFocus}
        type="button"
        aria-disabled="true"
        aria-label={
          locked
            ? `${targetLabel} masih terkunci`
            : `Tidak ada ${targetLabel.toLowerCase()}`
        }
        className={`${SHAPE_CLASS} ${DISABLED_CLASS}`}
      >
        {icon}
      </button>
    );
  }

  return (
    <Link
      ref={restoreFocus}
      href={`/belajar/${lessonSlug}/materi/${target.id}`}
      aria-label={`${targetLabel}: ${target.latin}`}
      onClick={() => {
        pendingFocus = direction;
      }}
      className={`${SHAPE_CLASS} ${ENABLED_CLASS}`}
    >
      {icon}
    </Link>
  );
}
