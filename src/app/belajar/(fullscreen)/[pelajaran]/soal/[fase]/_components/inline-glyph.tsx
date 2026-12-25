import Image from "next/image";

import type { Aksara } from "@/app/belajar/aksara";

// Sits in a line of text at about cap height; width follows each glyph's own aspect ratio.
export function InlineGlyph({ aksara, alt = "" }: { aksara: Aksara; alt?: string }) {
  const { image } = aksara;

  return (
    <Image
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      sizes="96px"
      className="sticker-outline inline-block h-[1.05em] w-auto align-[-0.15em]"
    />
  );
}
