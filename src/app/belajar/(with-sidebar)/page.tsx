import type { Metadata } from "next";

import { LESSONS } from "@/app/belajar/lessons";

import { LessonCard } from "./_components/lesson-card";

export const metadata: Metadata = {
  title: "Belajar | Balingo",
};

export default function BelajarPage() {
  return (
    <div className="px-4 pt-6 pb-8 md:pt-22 md:pr-18 md:pl-13">
      <h1 className="sr-only">Daftar pelajaran</h1>
      <ul className="flex max-w-245 flex-col gap-6 md:gap-14">
        {LESSONS.map((lesson) => (
          <li key={lesson.slug}>
            <LessonCard lesson={lesson} />
          </li>
        ))}
      </ul>
    </div>
  );
}
