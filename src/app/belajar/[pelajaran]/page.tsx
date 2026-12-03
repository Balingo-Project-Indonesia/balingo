import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getLevelStatuses, SAMPLE_PROGRESS } from "../learner-progress";
import { getLesson, LESSONS } from "../lessons";
import { BackLink } from "./_components/back-link";
import { LearnerStats } from "./_components/learner-stats";
import { LevelPath } from "./_components/level-path";
import { ProgressPanel } from "./_components/progress-panel";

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

export default async function LevelMapPage({ params }: PageProps<"/belajar/[pelajaran]">) {
  const { pelajaran } = await params;
  const lesson = getLesson(pelajaran);
  if (!lesson) notFound();

  const progress = SAMPLE_PROGRESS;
  const completed = Math.min(progress.completedLevels[lesson.slug] ?? 0, lesson.levelCount);
  const statuses = getLevelStatuses(lesson.levelCount, completed);

  return (
    <div className="flex flex-1">
      {/* Only the level column carries the pattern; it is a 1452px artboard export, kept at design size. */}
      <div className="min-w-0 flex-1 bg-[url(/assets/backgrounds/background-belajar.webp)] bg-size-[1452px_auto] bg-top bg-repeat px-4 pt-6 pb-16 md:px-6 md:pt-14.5">
        <h1 className="sr-only">Level {lesson.title}</h1>
        <LearnerStats progress={progress} className="mb-6 xl:hidden" />
        <BackLink />
        <div className="mt-10 md:mt-18">
          <LevelPath lessonSlug={lesson.slug} lessonTitle={lesson.title} statuses={statuses} />
        </div>
      </div>
      <ProgressPanel progress={progress} />
    </div>
  );
}
