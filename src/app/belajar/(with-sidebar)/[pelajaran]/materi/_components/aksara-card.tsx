import Image from "next/image";
import Link from "next/link";

import type { MateriItem, Pengangge } from "@/app/belajar/aksara";
import { PenganggeGlyph } from "@/components/pengangge-glyph";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

// Glyphs are exported at one shared scale, so each is sized by its own pixel width against
// this reference instead of all being forced to one size; stroke weights then stay equal.
const GLYPH_SCALE_PX = 300;

const TILE_CLASS =
  "flex aspect-square w-full flex-col items-center justify-center rounded-2xl p-2 transition focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none md:rounded-3xl";
const LATIN_CLASS =
  "sticker-outline mt-1 text-lg leading-none font-black text-foreground sm:text-2xl xl:text-3xl";

// `eager` is for cards in the first row, whose glyph is the page's LCP element.
// `glyphScale` is the set's export scale against the aksara exports (see MateriSet).
export function AksaraCard({
  aksara,
  lessonSlug,
  itemLabel,
  glyphScale,
  locked = false,
  eager = false,
}: {
  aksara: MateriItem;
  lessonSlug: string;
  itemLabel: string;
  glyphScale: number;
  locked?: boolean;
  eager?: boolean;
}) {
  if (aksara.kind === "pengangge") {
    return (
      <PenganggeCard pengangge={aksara} lessonSlug={lessonSlug} itemLabel={itemLabel} eager={eager} />
    );
  }

  const { image } = aksara;
  const glyph = (
    <Image
      src={image.src}
      alt=""
      width={image.width}
      height={image.height}
      loading={eager ? "eager" : "lazy"}
      sizes="(min-width: 1280px) 190px, (min-width: 640px) 20vw, 30vw"
      className="sticker-outline h-auto"
      style={{ width: `${(image.width / (GLYPH_SCALE_PX * glyphScale)) * 100}%` }}
    />
  );

  if (locked) {
    // A button, not a link: a click or tap explains why the card is locked instead of opening it.
    // Popover rather than Tooltip, because a Radix tooltip never opens on touch.
    return (
      <Popover>
        <PopoverTrigger asChild>
          <button type="button" className={`cursor-not-allowed bg-aksara-tile-locked ${TILE_CLASS}`}>
            {glyph}
            <span className={LATIN_CLASS}>
              <span className="sr-only">{itemLabel} </span>
              {aksara.latin}
              <span className="sr-only">, terkunci</span>
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent
          side="top"
          className="w-auto max-w-64 bg-foreground px-3 py-2 text-center font-semibold text-background ring-0 motion-reduce:animate-none"
        >
          {itemLabel} ini masih terkunci. Pelajari dulu semua {itemLabel.toLowerCase()} yang terbuka
          dan selesaikan latihannya.
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Link
      href={`/belajar/${lessonSlug}/materi/${aksara.id}`}
      className={`bg-aksara-tile hover:brightness-105 motion-safe:active:translate-y-1 ${TILE_CLASS}`}
    >
      {glyph}
      <p className={LATIN_CLASS}>
        <span className="sr-only">{itemLabel} </span>
        {aksara.latin}
      </p>
    </Link>
  );
}

// Name on top, the mark against its consonant dots, and the vowel it gives, as in the reference.
// Sized in cqw against the card, so the layout keeps its proportions at every card size.
function PenganggeCard({
  pengangge,
  lessonSlug,
  itemLabel,
  eager,
}: {
  pengangge: Pengangge;
  lessonSlug: string;
  itemLabel: string;
  eager: boolean;
}) {
  // The reference sets the two-word name smaller so it fits on one line.
  const nameSize = pengangge.latin.length > 8 ? "text-[10cqw]" : "text-[14cqw]";

  return (
    <Link
      href={`/belajar/${lessonSlug}/materi/${pengangge.id}`}
      className="@container flex aspect-square w-full flex-col items-center rounded-2xl bg-aksara-tile pt-[6%] pb-[7%] transition hover:brightness-105 focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none motion-safe:active:translate-y-1 md:rounded-3xl"
    >
      <span className="sr-only">
        {itemLabel} {pengangge.latin}, bunyi {pengangge.sound}
      </span>
      <span
        aria-hidden="true"
        className={`sticker-outline leading-none font-black whitespace-nowrap text-foreground ${nameSize}`}
      >
        {pengangge.latin}
      </span>
      <span className="flex min-h-0 w-full flex-1 items-end justify-center">
        <PenganggeGlyph
          pengangge={pengangge}
          sizes="(min-width: 640px) 110px, 60px"
          eager={eager}
        />
      </span>
      <span
        aria-hidden="true"
        className="sticker-outline mt-[2cqw] text-[16cqw] leading-none font-black text-foreground"
      >
        {pengangge.sound}
      </span>
    </Link>
  );
}
