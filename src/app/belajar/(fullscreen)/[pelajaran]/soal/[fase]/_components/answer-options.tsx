import { Check, X } from "lucide-react";

import type { QuizQuestion } from "@/app/belajar/quiz";

const BASE_CLASS =
  "flex h-16 min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl border-4 bg-background text-3xl font-bold text-foreground transition focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none md:h-25 md:max-w-70 md:rounded-3xl md:text-5xl";
const IDLE_CLASS = "border-brand hover:bg-brand/10 motion-safe:active:translate-y-1";

// Once answered, both buttons lock and the result is marked with an icon as well as a color.
export function AnswerOptions({
  question,
  selected,
  labelledBy,
  autoFocus,
  onSelect,
}: {
  question: QuizQuestion;
  selected: string | null;
  labelledBy: string;
  // Set after the first question, so focus lands on the new options instead of being lost.
  autoFocus: boolean;
  onSelect: (option: string) => void;
}) {
  const answered = selected !== null;

  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className="mx-auto flex w-full max-w-4xl gap-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 motion-safe:ease-out md:justify-center md:gap-55"
    >
      {question.options.map((option, index) => {
        const isAnswer = option === question.answer;
        const isPicked = option === selected;
        const mark = answered && isAnswer ? "benar" : answered && isPicked ? "salah" : null;

        return (
          <button
            key={option}
            type="button"
            disabled={answered}
            autoFocus={autoFocus && index === 0}
            onClick={() => onSelect(option)}
            className={`${BASE_CLASS} ${
              mark === "benar"
                ? "border-brand bg-brand/10"
                : mark === "salah"
                  ? "border-quiz-wrong bg-quiz-wrong/10"
                  : answered
                    ? "border-brand opacity-60"
                    : IDLE_CLASS
            }`}
          >
            {mark === "benar" && <Check aria-hidden="true" strokeWidth={3.5} className="size-[0.7em] text-brand" />}
            {mark === "salah" && <X aria-hidden="true" strokeWidth={3.5} className="size-[0.7em] text-quiz-wrong" />}
            {option}
            {mark && <span className="sr-only">, {mark === "benar" ? "jawaban benar" : "pilihanmu, salah"}</span>}
          </button>
        );
      })}
    </div>
  );
}
