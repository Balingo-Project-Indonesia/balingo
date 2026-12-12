import Image from "next/image";
import Link from "next/link";

import { getMateri } from "@/app/belajar/aksara";
import type { Lesson, LessonTone } from "@/app/belajar/lessons";
import { Button } from "@/components/ui/button";

const TONE_CLASS: Record<LessonTone, string> = {
  neutral: "bg-lesson-neutral",
  sand: "bg-lesson-sand",
  sage: "bg-lesson-sage",
};

// Illustrations are cropped tight to their artwork, so any of them can be centered.
// From xl it is centered in the card's right half, as in the reference design;
// narrower cards have no room beside the text, so it sits above the content instead.
export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { illustration } = lesson;
  // Lessons with study material open it first; the others go straight to their level path.
  const startHref = getMateri(lesson.slug) ? `/belajar/${lesson.slug}/materi` : `/belajar/${lesson.slug}`;

  return (
    <article
      className={`relative flex flex-col gap-6 overflow-hidden rounded-2xl px-6 pt-6 pb-9 md:px-14 md:pb-14 xl:min-h-102.25 xl:justify-between xl:pt-12 ${TONE_CLASS[lesson.tone]}`}
    >
      <Image
        src={illustration.src}
        alt=""
        width={illustration.width}
        height={illustration.height}
        sizes="(min-width: 1280px) 400px, (min-width: 640px) 220px, 180px"
        className="pointer-events-none mx-auto h-44 w-auto sm:h-56 xl:absolute xl:top-2 xl:right-0 xl:h-[calc(100%-1rem)] xl:w-[51.5%] xl:object-contain"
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
        {/* Prefetching this link's params lets the next page arrive with the shell instead of after the click. */}
        <Link href={startHref} prefetch={true}>
          Mulai<span className="sr-only"> pelajaran {lesson.title}</span>
        </Link>
      </Button>
    </article>
  );
}
