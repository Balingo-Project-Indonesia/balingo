import Image from "next/image";
import type { CSSProperties } from "react";

import { type Pengangge, PENGANGGE_DOTS, type PenganggeMark } from "@/app/belajar/aksara";

// Marks, dots and spacing are measured on the 295px reference card and drawn in cqw, so they
// keep the reference's proportions in any card that is a size container.
const REFERENCE_CARD_PX = 295;

function cqw(referencePx: number, zoom: number): string {
  return `${(referencePx / REFERENCE_CARD_PX) * 100 * zoom}cqw`;
}

function Mark({
  mark,
  zoom,
  sizes,
  eager,
  style,
}: {
  mark: PenganggeMark;
  zoom: number;
  sizes: string;
  eager: boolean;
  style?: CSSProperties;
}) {
  return (
    <Image
      src={mark.src}
      alt=""
      width={mark.width}
      height={mark.height}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      className="h-auto shrink-0"
      style={{ width: cqw(mark.width * mark.scale, zoom), ...style }}
    />
  );
}

// Decorative: the card around it names the mark and its sound in text.
// `zoom` scales the reference layout down for cards that hold more, such as the flashcard.
export function PenganggeGlyph({
  pengangge,
  zoom = 1,
  sizes,
  eager = false,
}: {
  pengangge: Pengangge;
  zoom?: number;
  sizes: string;
  eager?: boolean;
}) {
  const { layout, marks } = pengangge;
  const [first, second] = marks;
  const shared = { zoom, sizes, eager };
  const dots = (style?: CSSProperties) => <Mark mark={PENGANGGE_DOTS} {...shared} style={style} />;

  if (layout === "above") {
    return (
      <div aria-hidden="true" className="flex flex-col items-center" style={{ gap: cqw(48, zoom) }}>
        <Mark mark={first} {...shared} />
        {dots()}
      </div>
    );
  }

  if (layout === "before") {
    return (
      <div aria-hidden="true" className="flex items-end">
        <Mark mark={first} {...shared} />
        {dots({ marginBottom: cqw(21, zoom) })}
      </div>
    );
  }

  if (layout === "below") {
    // Suku hangs from the end of the consonant.
    return (
      <div aria-hidden="true" className="flex flex-col items-end">
        {dots()}
        <Mark mark={first} {...shared} style={{ marginRight: cqw(3, zoom) }} />
      </div>
    );
  }

  // Around: the dots sit a little below the middle of the two marks.
  return (
    <div aria-hidden="true" className="flex items-center">
      <Mark mark={first} {...shared} />
      {dots({ marginTop: cqw(38, zoom), marginLeft: cqw(2, zoom) })}
      {second && <Mark mark={second} {...shared} style={{ marginLeft: cqw(9, zoom) }} />}
    </div>
  );
}
