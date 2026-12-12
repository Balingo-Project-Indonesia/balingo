import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { getLevelStatuses, type LearnerProgress, SAMPLE_PROGRESS } from "@/app/belajar/learner-progress";
import { getLesson, LESSONS } from "@/app/belajar/lessons";

import { BackLink } from "./_components/back-link";
import { LearnerStats } from "./_components/learner-stats";
import { LevelPath } from "./_components/level-path";
import { ProgressPanel } from "./_components/progress-panel";

type LevelMapParams = PageProps<"/belajar/[pelajaran]">["params"];

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ pelajaran: lesson.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/belajar/[pelajaran]">): Promise<Metadata> {
  const { pelajaran } = await params;
  const lesson = getLesson(pelajaran);

  return { title: `${lesson?.title ?? "Pelajaran tidak ditemukan"} | Balingo` };
}

// Only the lesson-specific part waits for params, so the rest of the page is in the
// shared shell and client navigations into any lesson render instantly.
export default function LevelMapPage({ params }: PageProps<"/belajar/[pelajaran]">) {
  const progress = SAMPLE_PROGRESS;

  return (
    <div className="flex flex-1">
      {/* Only the level column carries the pattern; it is a 1452px artboard export, kept at design size. */}
      <div className="min-w-0 flex-1 bg-[url(/assets/backgrounds/background-belajar.webp)] bg-size-[1452px_auto] bg-top bg-repeat px-4 pt-6 pb-16 md:px-6 md:pt-14.5">
        <LearnerStats progress={progress} className="mb-6 xl:hidden" />
        <BackLink />
        <Suspense fallback={<LevelPathFallback />}>
          <LessonLevels params={params} progress={progress} />
        </Suspense>
      </div>
      <ProgressPanel progress={progress} />
    </div>
  );
}

async function LessonLevels({ params, progress }: { params: LevelMapParams; progress: LearnerProgress }) {
  const { pelajaran } = await params;
  const lesson = getLesson(pelajaran);
  if (!lesson) notFound();

  const completed = Math.min(progress.completedLevels[lesson.slug] ?? 0, lesson.levelCount);
  const statuses = getLevelStatuses(lesson.levelCount, completed);

  return (
    <>
      <h1 className="sr-only">Level {lesson.title}</h1>
      <div className="mt-10 md:mt-18">
        <LevelPath lessonSlug={lesson.slug} lessonTitle={lesson.title} statuses={statuses} />
      </div>
    </>
  );
}

function LevelPathFallback() {
  return (
    <p role="status" className="mt-10 min-h-[60svh] md:mt-18">
      <span className="sr-only">Memuat level…</span>
    </p>
  );
}
