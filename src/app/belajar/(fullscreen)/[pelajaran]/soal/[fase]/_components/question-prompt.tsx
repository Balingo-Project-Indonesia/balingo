import Image from "next/image";

import type { Aksara } from "@/app/belajar/aksara";

import { InlineGlyph } from "./inline-glyph";

// TODO(mascot): Nala idle stands in until the quiz has its own character art.
// Cropped to the character, so its height sets the size in each layout.
export const NALA_IDLE = { src: "/assets/mascots/nala-idle.png", width: 239, height: 426 };

// `turn` remounts the heading so each new question fades in; Nala stays put.
export function QuestionPrompt({ aksara, id, turn }: { aksara: Aksara; id: string; turn: number }) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 md:flex-row md:gap-16">
      {/* The svh cap keeps the answer buttons in view on short screens. */}
      <Image
        src={NALA_IDLE.src}
        alt=""
        width={NALA_IDLE.width}
        height={NALA_IDLE.height}
        loading="eager"
        sizes="(min-width: 768px) 240px, 100px"
        className="h-[min(11rem,26svh)] w-auto shrink-0 md:h-[min(26rem,42svh)]"
      />
      <h1
        key={turn}
        id={id}
        className="text-center text-3xl leading-tight font-bold text-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 motion-safe:ease-out md:text-left md:text-5xl"
      >
        Aksara Bali <InlineGlyph aksara={aksara} alt="pada gambar" />{" "}
        <span className="whitespace-nowrap">dibaca ...</span>
      </h1>
    </div>
  );
}
