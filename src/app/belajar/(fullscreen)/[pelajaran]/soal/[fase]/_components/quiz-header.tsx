import { X } from "lucide-react";
import Link from "next/link";

import { Progress } from "@/components/ui/progress";

// The feedback panel repeats this desktop row, with an empty slot where the close button sits,
// so it spans exactly the progress bar.
export const DESKTOP_ROW_CLASS = "md:gap-8 md:px-16";
export const DESKTOP_CLOSE_SLOT_CLASS = "md:-ml-2 md:size-14";

// `step` is the 1-based question being worked on; it only moves on after a correct answer.
export function QuizHeader({
  step,
  total,
  closeHref,
}: {
  step: number;
  total: number;
  closeHref: string;
}) {
  const label = `Soal ${step} dari ${total}`;

  return (
    <header className={`flex items-center gap-4 px-4 pt-4 md:pt-10 ${DESKTOP_ROW_CLASS}`}>
      <Link
        href={closeHref}
        aria-label="Tutup soal, kembali ke daftar aksara"
        className={`-ml-2 flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none ${DESKTOP_CLOSE_SLOT_CLASS}`}
      >
        <X aria-hidden="true" strokeWidth={2.5} className="size-8 md:size-11" />
      </Link>
      <div className="relative flex-1">
        <Progress
          value={(step / total) * 100}
          getValueLabel={() => label}
          aria-label={label}
          className="h-5 bg-quiz-track md:h-6 *:data-[slot=progress-indicator]:rounded-full *:data-[slot=progress-indicator]:bg-cta-edge *:data-[slot=progress-indicator]:duration-500 *:data-[slot=progress-indicator]:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:*:data-[slot=progress-indicator]:transition-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground md:text-sm"
        >
          {step}/{total}
        </span>
      </div>
    </header>
  );
}
