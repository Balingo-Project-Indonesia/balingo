import { X } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import {
  getAksaraDetail,
  getMateri,
  LESSON_SLUGS_WITH_MATERI,
} from "@/app/belajar/aksara";
import { getLesson } from "@/app/belajar/lessons";
import { Button } from "@/components/ui/button";

import { AksaraFlashcard } from "./_components/aksara-flashcard";

type AksaraParams = PageProps<"/belajar/[pelajaran]/materi/[aksara]">["params"];

export function generateStaticParams() {
  return LESSON_SLUGS_WITH_MATERI.flatMap((pelajaran) =>
    (getMateri(pelajaran) ?? []).map((aksara) => ({
      pelajaran,
      aksara: aksara.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/belajar/[pelajaran]/materi/[aksara]">): Promise<Metadata> {
  const { pelajaran, aksara } = await params;
  const lesson = getLesson(pelajaran);
  const detail = getAksaraDetail(pelajaran, aksara);

  return {
    title:
      lesson && detail
        ? `${detail.aksara.latin} · Materi ${lesson.title} | Balingo`
        : "Aksara tidak ditemukan | Balingo",
  };
}

// Full screen like an exercise: no sidebar or bottom nav, only close, the card, and continue.
export default function AksaraPage({
  params,
}: PageProps<"/belajar/[pelajaran]/materi/[aksara]">) {
  return (
    <main className="flex min-h-svh flex-col px-8 pt-4 pb-6 md:px-20 md:pt-10 md:pb-12">
      <Suspense fallback={<AksaraFallback />}>
        <AksaraDetailContent params={params} />
      </Suspense>
    </main>
  );
}

async function AksaraDetailContent({ params }: { params: AksaraParams }) {
  const { pelajaran, aksara } = await params;
  const lesson = getLesson(pelajaran);
  const detail = getAksaraDetail(pelajaran, aksara);
  if (!lesson || !detail) notFound();

  return (
    <>
      <Link
        href={`/belajar/${lesson.slug}/materi`}
        aria-label="Tutup, kembali ke daftar aksara"
        className="-ml-3 flex size-11 items-center justify-center rounded-lg text-muted-foreground transition hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none md:size-14"
      >
        <X aria-hidden="true" strokeWidth={2.5} className="size-8 md:size-11" />
      </Link>
      <h1 className="sr-only">Aksara {detail.aksara.latin}</h1>
      <p className="sr-only">
        Aksara {detail.position} dari {detail.total}
      </p>
      <div className="flex flex-1 items-center justify-center py-8">
        <AksaraFlashcard
          aksara={detail.aksara}
          previous={detail.previous}
          next={detail.next}
          lessonSlug={lesson.slug}
        />
      </div>
      <div className="flex md:justify-end">
        <Button
          asChild
          variant="cta"
          className="h-14 w-full rounded-xl text-lg md:w-auto md:px-10"
        >
          <Link href={`/belajar/${lesson.slug}`}>
            Selanjutnya<span className="sr-only"> ke level {lesson.title}</span>
          </Link>
        </Button>
      </div>
    </>
  );
}

function AksaraFallback() {
  return (
    <p role="status" className="flex-1">
      <span className="sr-only">Memuat aksara…</span>
    </p>
  );
}
