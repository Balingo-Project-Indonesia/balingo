import Image from "next/image";

import type { Aksara } from "@/app/belajar/aksara";

import { SoundButton } from "./sound-button";
import { StepButton } from "./step-button";

// Same idea as the grid tile: glyph width follows its own pixel width against one reference,
// so stroke weights match across letters. 390 puts "ha" at the reference's ~61% of the card.
const GLYPH_SCALE_PX = 390;

export function AksaraFlashcard({
  aksara,
  previous,
  next,
  lessonSlug,
}: {
  aksara: Aksara;
  previous: Aksara | undefined;
  next: Aksara | undefined;
  lessonSlug: string;
}) {
  const { image } = aksara;

  return (
    // The svh cap keeps the whole card in view on short laptop screens.
    <div className="relative aspect-square w-full max-w-[min(41.75rem,68svh)] min-w-60">
      <div className="flex size-full flex-col items-center justify-center gap-2 rounded-[2rem] bg-aksara-tile shadow-[0_10px_0_var(--card-edge)] md:gap-4 md:rounded-[3rem] md:shadow-[0_16px_0_var(--card-edge)]">
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          loading="eager"
          sizes="(min-width: 768px) 460px, 70vw"
          className="sticker-outline h-auto md:[--sticker-width:4px]"
          style={{ width: `${(image.width / GLYPH_SCALE_PX) * 100}%` }}
        />
        <p className="sticker-outline text-4xl leading-none font-black text-foreground md:text-6xl md:[--sticker-width:4px]">
          {aksara.latin}
        </p>
        <div className="mt-2 md:mt-4">
          <SoundButton latin={aksara.latin} />
        </div>
      </div>
      {/* Half of each button hangs over the card edge; the page padding leaves room for it. */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
        <StepButton direction="previous" target={previous} lessonSlug={lessonSlug} />
      </div>
      <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
        <StepButton direction="next" target={next} lessonSlug={lessonSlug} />
      </div>
    </div>
  );
}
