import { ChevronRight } from "lucide-react";
import type { AnimationEvent } from "react";

import type { Aksara } from "@/app/belajar/aksara";

import { InlineGlyph } from "./inline-glyph";
import { DESKTOP_CLOSE_SLOT_CLASS, DESKTOP_ROW_CLASS } from "./quiz-header";

const MESSAGE_ID = "quiz-feedback";

// Enter eases out and exit eases in, so the panel decelerates into place and accelerates away.
const ENTER_CLASS =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";
const EXIT_CLASS =
  "motion-safe:animate-out motion-safe:fade-out motion-safe:slide-out-to-bottom motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.64,0,0.78,0)] motion-safe:fill-mode-forwards";

// Slides up over the answer buttons. The headline states the result in words, so it never
// relies on the green or orange alone. Focus moves to the continue button, which reads the
// message out through aria-describedby. While `closing`, it plays its exit and then reports
// `onClosed`, so the next question only appears once the panel is gone.
export function FeedbackPanel({
  correct,
  aksara,
  answer,
  isLast,
  closing,
  onContinue,
  onClosed,
}: {
  correct: boolean;
  aksara: Aksara;
  answer: string;
  isLast: boolean;
  closing: boolean;
  onContinue: () => void;
  onClosed: () => void;
}) {
  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (closing && event.target === event.currentTarget) onClosed();
  }

  return (
    // Full width on phones; from md the row matches the header's, so the panel spans the progress bar.
    <div
      onAnimationEnd={handleAnimationEnd}
      className={`fixed inset-x-0 bottom-0 flex ${DESKTOP_ROW_CLASS} ${closing ? EXIT_CLASS : ENTER_CLASS}`}
    >
      <div aria-hidden="true" className={`hidden shrink-0 md:block ${DESKTOP_CLOSE_SLOT_CLASS}`} />
      <div
        className={`flex min-w-0 flex-1 items-center gap-4 rounded-t-[2rem] px-6 py-5 text-quiz-panel-foreground md:gap-12 md:rounded-t-[2.5rem] md:px-14 md:py-7 ${
          correct ? "bg-brand" : "bg-quiz-wrong"
        }`}
      >
        <p
          id={MESSAGE_ID}
          className="flex-1 text-xl leading-snug font-bold md:text-3xl"
        >
          <span className="block">
            {correct
              ? "Yeay! Jawabanmu benar!"
              : "Oops! Jawabanmu masih kurang tepat!"}
          </span>{" "}
          Aksara <InlineGlyph aksara={aksara} /> dibaca {answer}
        </p>
        <button
          type="button"
          autoFocus
          onClick={onContinue}
          aria-disabled={closing}
          aria-label={isLast ? "Lihat hasil" : "Lanjut ke soal berikutnya"}
          aria-describedby={MESSAGE_ID}
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-step-button text-step-button-foreground shadow-[0_5px_0_var(--step-button-edge)] transition hover:brightness-105 focus-visible:ring-4 focus-visible:ring-quiz-panel-foreground focus-visible:outline-none motion-safe:active:translate-y-1 md:size-20 md:shadow-[0_6px_0_var(--step-button-edge)]"
        >
          <ChevronRight
            aria-hidden="true"
            strokeWidth={3.5}
            className="size-1/2"
          />
        </button>
      </div>
    </div>
  );
}
