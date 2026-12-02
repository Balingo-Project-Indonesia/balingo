import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import type { Lesson, LessonTone } from "../lessons";

const TONE_CLASS: Record<LessonTone, string> = {
  neutral: "bg-lesson-neutral",
  sand: "bg-lesson-sand",
  sage: "bg-lesson-sage",
};

// From xl the illustration fills the card height on the right, as in the reference design.
// Narrower cards have no room beside the text, so it sits above the content instead.
export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { illustration } = lesson;

  return (
    <article
      className={`relative flex flex-col gap-6 overflow-hidden rounded-2xl px-6 pt-6 pb-9 md:px-14 md:pb-14 xl:min-h-102.25 xl:justify-between xl:pt-12 ${TONE_CLASS[lesson.tone]}`}
    >
      <Image
        src={illustration.src}
        alt=""
        width={illustration.width}
        height={illustration.height}
        sizes="(min-width: 1280px) 630px, (min-width: 640px) 340px, 270px"
        className="pointer-events-none mx-auto h-44 w-auto sm:h-56 xl:absolute xl:top-0 xl:right-0 xl:mx-0 xl:h-full"
      />
      <div>
        <h2 className="text-2xl font-bold md:text-4xl">{lesson.title}</h2>
        <p className="mt-2 max-w-sm md:mt-3 md:text-lg">{lesson.description}</p>
      </div>
      <Button
        asChild
        variant="cta"
        className="h-14 w-full rounded-xl text-lg sm:w-77 md:h-16 md:text-xl"
      >
        <Link href={`/belajar/${lesson.slug}`}>
          Mulai<span className="sr-only"> pelajaran {lesson.title}</span>
        </Link>
      </Button>
    </article>
  );
}
