import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  getMateriSet,
  getUnlockedAksaraCount,
  LESSON_SLUGS_WITH_MATERI,
  type MateriSet,
} from "@/app/belajar/aksara";
import { SAMPLE_PROGRESS } from "@/app/belajar/learner-progress";
import { getLesson } from "@/app/belajar/lessons";

import { AksaraCard } from "./_components/aksara-card";
import { BackLink } from "./_components/back-link";

type MateriParams = PageProps<"/belajar/[pelajaran]/materi">["params"];

// The widest grid has four columns.
const FIRST_ROW_SIZE = 4;

const GRID_COLUMNS: Record<MateriSet["cardSize"], string> = {
  compact: "grid-cols-3 lg:grid-cols-4",
  // Large cards hold a name, a mark and a sound, too much for three columns on a phone.
  large: "grid-cols-2 sm:grid-cols-3",
};

export function generateStaticParams() {
  return LESSON_SLUGS_WITH_MATERI.map((pelajaran) => ({ pelajaran }));
}

export async function generateMetadata({
  params,
}: PageProps<"/belajar/[pelajaran]/materi">): Promise<Metadata> {
  const { pelajaran } = await params;
  const lesson = getLesson(pelajaran);

  return { title: `${lesson ? `Materi ${lesson.title}` : "Materi tidak ditemukan"} | Balingo` };
}

// Same split as the level map: only the lesson-specific part waits for params.
export default function MateriPage({ params }: PageProps<"/belajar/[pelajaran]/materi">) {
  return (
    <div className="px-4 pt-6 pb-16 md:px-6 md:pt-14.5 xl:pr-12 xl:pl-12">
      {/* Needs no params, so it renders in the static shell. */}
      <BackLink />
      <Suspense fallback={<MateriFallback />}>
        <LessonMateri params={params} />
      </Suspense>
    </div>
  );
}

async function LessonMateri({ params }: { params: MateriParams }) {
  const { pelajaran } = await params;
  const lesson = getLesson(pelajaran);
  const materi = getMateriSet(pelajaran);
  if (!lesson || !materi) notFound();

  // TODO(backend): sample progress until accounts and storage exist.
  const unlockedCount = getUnlockedAksaraCount(
    lesson.slug,
    SAMPLE_PROGRESS.completedMateriPhases[lesson.slug] ?? 0,
  );

  return (
    <>
      <h1 className="sr-only">Materi {lesson.title}</h1>
      <ul
        className={`mt-8 grid max-w-235 gap-3 sm:gap-5 md:mt-12 xl:gap-9 ${GRID_COLUMNS[materi.cardSize]}`}
      >
        {materi.items.map((aksara, index) => (
          <li key={aksara.id}>
            <AksaraCard
              aksara={aksara}
              lessonSlug={lesson.slug}
              itemLabel={materi.itemLabel}
              glyphScale={materi.glyphScale}
              locked={index >= unlockedCount}
              eager={index < FIRST_ROW_SIZE}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

function MateriFallback() {
  return (
    <p role="status" className="min-h-[60svh]">
      <span className="sr-only">Memuat materi…</span>
    </p>
  );
}
