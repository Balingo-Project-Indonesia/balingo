import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { getMateriPhaseCount, LESSON_SLUGS_WITH_MATERI } from "@/app/belajar/aksara";
import { SAMPLE_PROGRESS } from "@/app/belajar/learner-progress";
import { getLesson } from "@/app/belajar/lessons";
import { getPhaseQuiz } from "@/app/belajar/quiz";

import { QuizSession } from "./_components/quiz-session";

type SoalParams = PageProps<"/belajar/[pelajaran]/soal/[fase]">["params"];

export function generateStaticParams() {
  return LESSON_SLUGS_WITH_MATERI.flatMap((pelajaran) =>
    Array.from({ length: getMateriPhaseCount(pelajaran) }, (_, index) => ({
      pelajaran,
      fase: String(index + 1),
    })),
  );
}

// Only a plain phase number within the lesson is valid, so "01", "1.5" or "abc" are not found.
function parsePhase(lessonSlug: string, fase: string): number | undefined {
  if (!/^[1-9]\d*$/.test(fase)) return undefined;
  const phase = Number(fase);
  return phase <= getMateriPhaseCount(lessonSlug) ? phase : undefined;
}

export async function generateMetadata({
  params,
}: PageProps<"/belajar/[pelajaran]/soal/[fase]">): Promise<Metadata> {
  const { pelajaran, fase } = await params;
  const lesson = getLesson(pelajaran);
  const phase = parsePhase(pelajaran, fase);

  return {
    title: lesson && phase ? `Soal Fase ${phase} · ${lesson.title} | Balingo` : "Soal tidak ditemukan | Balingo",
  };
}

// Full screen like the aksara detail: no sidebar or bottom nav while answering.
export default function SoalPage({ params }: PageProps<"/belajar/[pelajaran]/soal/[fase]">) {
  return (
    <main className="flex min-h-svh flex-col">
      <Suspense fallback={<SoalFallback />}>
        <PhaseQuiz params={params} />
      </Suspense>
    </main>
  );
}

async function PhaseQuiz({ params }: { params: SoalParams }) {
  const { pelajaran, fase } = await params;
  const lesson = getLesson(pelajaran);
  const phase = parsePhase(pelajaran, fase);
  if (!lesson || !phase) notFound();

  // TODO(backend): sample progress until accounts and storage exist.
  const completedPhases = SAMPLE_PROGRESS.completedMateriPhases[lesson.slug] ?? 0;
  if (phase > completedPhases + 1) redirect(`/belajar/${lesson.slug}/materi`);

  // The mock picks wrong options at random, so like the real fetch it runs per request.
  await connection();
  const questions = await getPhaseQuiz(lesson.slug, phase);
  if (!questions) notFound();

  return <QuizSession questions={questions} lessonSlug={lesson.slug} />;
}

function SoalFallback() {
  return (
    <p role="status" className="flex-1">
      <span className="sr-only">Memuat soal…</span>
    </p>
  );
}
