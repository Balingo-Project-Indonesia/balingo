import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { NALA_IDLE } from "./question-prompt";

// TODO(backend): report the finished phase so the next one unlocks; progress is not saved yet.
export function QuizComplete({ continueHref }: { continueHref: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-10 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] md:gap-8">
      <Image
        src={NALA_IDLE.src}
        alt=""
        width={NALA_IDLE.width}
        height={NALA_IDLE.height}
        sizes="(min-width: 768px) 270px, 130px"
        className="h-[min(15rem,40svh)] w-auto md:h-[min(30rem,52svh)]"
      />
      {/* The answer buttons are gone by now, so focus moves here to announce the result. */}
      <h1
        ref={(node) => node?.focus()}
        tabIndex={-1}
        className="text-center text-3xl leading-tight font-bold text-brand outline-none md:text-5xl"
      >
        Woohooo! Kamu berhasil melewatinya!
      </h1>
      <div className="flex w-full max-w-258 md:justify-end">
        <Button asChild variant="cta" className="h-14 w-full rounded-xl text-lg md:w-auto md:px-10 md:text-xl">
          <Link href={continueHref}>
            Selanjutnya<span className="sr-only"> ke daftar aksara</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
