"use client";

import { useState } from "react";

import type { QuizQuestion } from "@/app/belajar/quiz";

import { AnswerOptions } from "./answer-options";
import { FeedbackPanel } from "./feedback-panel";
import { QuestionPrompt } from "./question-prompt";
import { QuizComplete } from "./quiz-complete";
import { QuizHeader } from "./quiz-header";

const QUESTION_ID = "quiz-question";

// The queue holds what is left to answer correctly: a correct answer removes the question, a
// wrong one sends it to the back. The phase is done when the queue is empty, so every aksara
// has been read correctly at least once.
export function QuizSession({ questions, lessonSlug }: { questions: QuizQuestion[]; lessonSlug: string }) {
  const [queue, setQueue] = useState(questions);
  const [correctCount, setCorrectCount] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  // True while the feedback panel plays its exit; the queue moves on once it is gone.
  const [closing, setClosing] = useState(false);
  // Counts finished turns; it remounts the answer buttons, even for a question asked again.
  const [turn, setTurn] = useState(0);

  const materiHref = `/belajar/${lessonSlug}/materi`;
  const current = queue[0];

  if (!current) return <QuizComplete continueHref={materiHref} />;

  const correct = selected === current.answer;

  function advance() {
    if (correct) {
      setCorrectCount((count) => count + 1);
      setQueue((items) => items.slice(1));
    } else {
      setQueue(([first, ...rest]) => [...rest, first]);
    }
    setSelected(null);
    setClosing(false);
    setTurn((value) => value + 1);
  }

  function handleContinue() {
    if (closing) return;
    // With reduced motion the panel has no exit animation, so there is no animationend to wait for.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) advance();
    else setClosing(true);
  }

  return (
    <>
      <QuizHeader
        step={Math.min(correctCount + 1, questions.length)}
        total={questions.length}
        closeHref={materiHref}
      />
      {/* The desktop bottom padding is taller than the feedback panel, so the answers keep clear of it. */}
      <div className="flex flex-1 flex-col justify-center gap-8 px-4 pt-6 pb-10 md:gap-12 md:px-16 md:pb-48">
        <QuestionPrompt aksara={current.aksara} id={QUESTION_ID} turn={turn} />
        <AnswerOptions
          key={turn}
          question={current}
          selected={selected}
          labelledBy={QUESTION_ID}
          autoFocus={turn > 0}
          onSelect={setSelected}
        />
      </div>
      {selected !== null && (
        <FeedbackPanel
          correct={correct}
          aksara={current.aksara}
          answer={current.answer}
          isLast={correct && queue.length === 1}
          closing={closing}
          onContinue={handleContinue}
          onClosed={advance}
        />
      )}
    </>
  );
}
