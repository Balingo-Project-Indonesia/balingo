import Image from "next/image";

import type { Aksara, MateriItem, Pengangge } from "@/app/belajar/aksara";
import { PenganggeGlyph } from "@/components/pengangge-glyph";

import { SoundButton } from "./sound-button";
import { StepButton } from "./step-button";

// Same idea as the grid tile: glyph width follows its own pixel width against one reference,
// so stroke weights match across letters. 390 puts "ha" at the reference's ~61% of the card.
// `glyphScale` is the set's export scale against the aksara exports (see MateriSet).
const GLYPH_SCALE_PX = 390;

export function AksaraFlashcard({
  aksara,
  previous,
  next,
  nextLocked,
  lessonSlug,
  itemLabel,
  glyphScale,
}: {
  aksara: MateriItem;
  previous: MateriItem | undefined;
  next: MateriItem | undefined;
  nextLocked: boolean;
  lessonSlug: string;
  itemLabel: string;
  glyphScale: number;
}) {
  return (
    // The svh cap keeps the whole card in view on short screens (laptops, phones in landscape).
    // Everything inside is sized in cqw against this container, so the contents shrink with the
    // card instead of jumping at width breakpoints. Proportions are from the 668px reference card.
    <div className="@container relative aspect-square w-full max-w-[min(41.75rem,68svh)]">
      <div className="flex size-full flex-col items-center justify-center gap-[2.4cqw] rounded-[7cqw] bg-aksara-tile shadow-[0_2.4cqw_0_var(--card-edge)]">
        {aksara.kind === "pengangge" ? (
          <PenganggeFace pengangge={aksara} />
        ) : (
          <GlyphFace aksara={aksara} glyphScale={glyphScale} />
        )}
        <div className="mt-[2.4cqw]">
          <SoundButton latin={aksara.latin} />
        </div>
      </div>
      {/* Half of each button hangs over the card edge; the page padding leaves room for it. */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
        <StepButton
          direction="previous"
          target={previous}
          lessonSlug={lessonSlug}
          itemLabel={itemLabel}
        />
      </div>
      <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2">
        <StepButton
          direction="next"
          target={next}
          locked={nextLocked}
          lessonSlug={lessonSlug}
          itemLabel={itemLabel}
        />
      </div>
    </div>
  );
}

function GlyphFace({ aksara, glyphScale }: { aksara: Aksara; glyphScale: number }) {
  const { image } = aksara;

  return (
    <>
      <Image
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        loading="eager"
        sizes="(min-width: 768px) 460px, 70vw"
        className="sticker-outline h-auto md:[--sticker-width:4px]"
        style={{ width: `${(image.width / (GLYPH_SCALE_PX * glyphScale)) * 100}%` }}
      />
      <p className="sticker-outline text-[10cqw] leading-none font-black text-foreground md:[--sticker-width:4px]">
        {aksara.latin}
      </p>
    </>
  );
}

// Same face as the grid card, scaled down to leave room for the sound button.
function PenganggeFace({ pengangge }: { pengangge: Pengangge }) {
  // The reference sets the two-word name smaller so it fits on one line.
  const nameSize = pengangge.latin.length > 8 ? "text-[7cqw]" : "text-[10cqw]";

  return (
    <>
      <p
        className={`sticker-outline leading-none font-black whitespace-nowrap text-foreground md:[--sticker-width:4px] ${nameSize}`}
      >
        {pengangge.latin}
      </p>
      <div className="my-[2.4cqw]">
        <PenganggeGlyph pengangge={pengangge} zoom={0.7} sizes="(min-width: 768px) 200px, 35vw" eager />
      </div>
      <p className="sticker-outline text-[11cqw] leading-none font-black text-foreground md:[--sticker-width:4px]">
        <span className="sr-only">bunyi </span>
        {pengangge.sound}
      </p>
    </>
  );
}
