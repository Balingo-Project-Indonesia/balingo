import Image from "next/image";
import Link from "next/link";

import type { LevelStatus } from "@/app/belajar/learner-progress";

const LEVEL_ICONS: Record<LevelStatus, { src: string; width: number; height: number }> = {
  selesai: { src: "/assets/icons/level-selesai-icon.webp", width: 285, height: 294 },
  terbuka: { src: "/assets/icons/level-terbuka-icon.webp", width: 288, height: 294 },
  terkunci: { src: "/assets/icons/level-terkunci-icon.webp", width: 288, height: 297 },
};

// Each status has its own icon (star, check, lock), so the state never relies on color alone.
export function LevelNode({
  lessonSlug,
  level,
  status,
}: {
  lessonSlug: string;
  level: number;
  status: LevelStatus;
}) {
  const icon = LEVEL_ICONS[status];
  const image = (
    <Image
      src={icon.src}
      alt={status === "terkunci" ? `Level ${level}, terkunci` : ""}
      width={icon.width}
      height={icon.height}
      sizes="96px"
      className="h-auto w-full"
    />
  );

  if (status === "terkunci") return image;

  return (
    // TODO(routes): the level exercise page does not exist yet.
    <Link
      href={`/belajar/${lessonSlug}/level/${level}`}
      aria-label={status === "selesai" ? `Level ${level}, selesai. Ulangi` : `Level ${level}, mulai`}
      className="block rounded-full transition hover:brightness-105 focus-visible:ring-4 focus-visible:ring-ring/60 focus-visible:outline-none motion-safe:active:translate-y-1"
    >
      {image}
    </Link>
  );
}
