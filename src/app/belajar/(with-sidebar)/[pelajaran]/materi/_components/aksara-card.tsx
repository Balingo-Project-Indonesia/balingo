import Image from "next/image";
import Link from "next/link";

import type { Aksara } from "@/app/belajar/aksara";

// Glyphs are exported at one shared scale, so each is sized by its own pixel width against
// this reference instead of all being forced to one size; stroke weights then stay equal.
const GLYPH_SCALE_PX = 300;

// `eager` is for cards in the first row, whose glyph is the page's LCP element.
export function AksaraCard({
  aksara,
  lessonSlug,
  eager = false,
}: {
  aksara: Aksara;
  lessonSlug: string;
  eager?: boolean;
}) {
  const { image } = aksara;

  return (
    <Link
      href={`/belajar/${lessonSlug}/materi/${aksara.id}`}
      className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-aksara-tile p-2 transition hover:brightness-105 focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none motion-safe:active:translate-y-1 md:rounded-3xl"
    >
      <Image
        src={image.src}
        alt=""
        width={image.width}
        height={image.height}
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1280px) 190px, (min-width: 640px) 20vw, 30vw"
        className="sticker-outline h-auto"
        style={{ width: `${(image.width / GLYPH_SCALE_PX) * 100}%` }}
      />
      <p className="sticker-outline mt-1 text-lg leading-none font-black text-foreground sm:text-2xl xl:text-3xl">
        <span className="sr-only">Aksara </span>
        {aksara.latin}
      </p>
    </Link>
  );
}
