export type Aksara = {
  // Matches the image file name in /assets/aksara.
  id: string;
  latin: string;
  image: { src: string; width: number; height: number };
};

function aksara(id: string, latin: string, width: number, height: number): Aksara {
  return { id, latin, image: { src: `/assets/aksara/${id}.png`, width, height } };
}

// The 18 aksara wianjana in the traditional ha-na-ca-ra-ka reading order.
// Image sizes are the pixel sizes of the exported glyphs, which differ per letter.
export const AKSARA_WIANJANA: Aksara[] = [
  aksara("ha", "a/ha", 240, 144),
  aksara("na", "na", 178, 144),
  aksara("ca", "ca", 182, 144),
  aksara("ra", "ra", 162, 148),
  aksara("ka", "ka", 217, 140),
  aksara("da", "da", 213, 136),
  aksara("ta", "ta", 232, 140),
  aksara("sa", "sa", 214, 150),
  aksara("wa", "wa", 217, 145),
  aksara("la", "la", 231, 141),
  aksara("ma", "ma", 201, 160),
  aksara("ga", "ga", 239, 143),
  aksara("ba", "ba", 256, 129),
  aksara("nga", "nga", 220, 130),
  aksara("pa", "pa", 193, 129),
  aksara("ja", "ja", 200, 154),
  aksara("ya", "ya", 231, 128),
  aksara("nya", "nya", 267, 103),
];

// Only lessons with study material get a /belajar/<slug>/materi page.
const MATERI_BY_LESSON: Partial<Record<string, Aksara[]>> = {
  "aksara-wianjana": AKSARA_WIANJANA,
};

export const LESSON_SLUGS_WITH_MATERI = Object.keys(MATERI_BY_LESSON);

export function getMateri(lessonSlug: string): Aksara[] | undefined {
  return MATERI_BY_LESSON[lessonSlug];
}

// Materi is studied in phases; each phase ends with an exercise that unlocks the next one.
const MATERI_PHASE_SIZE = 6;

// Finished phases and the first unfinished one are open, matching the level path's rule,
// so the open aksara are always a prefix of the list.
export function getUnlockedAksaraCount(lessonSlug: string, completedPhases: number): number {
  const total = getMateri(lessonSlug)?.length ?? 0;
  return Math.min((completedPhases + 1) * MATERI_PHASE_SIZE, total);
}

export function getMateriPhaseCount(lessonSlug: string): number {
  return Math.ceil((getMateri(lessonSlug)?.length ?? 0) / MATERI_PHASE_SIZE);
}

// `phase` is 1-based; an empty list means the lesson or phase does not exist.
export function getPhaseAksara(lessonSlug: string, phase: number): Aksara[] {
  const start = (phase - 1) * MATERI_PHASE_SIZE;
  return (getMateri(lessonSlug) ?? []).slice(start, start + MATERI_PHASE_SIZE);
}

export type AksaraDetail = {
  aksara: Aksara;
  // 1-based, for "Aksara 1 dari 18".
  position: number;
  total: number;
  // 1-based phase the aksara belongs to; its last aksara leads on to that phase's exercise.
  phase: number;
  isLastInPhase: boolean;
  // True when the aksara sits in a phase the learner has not unlocked yet.
  locked: boolean;
  previous: Aksara | undefined;
  // Undefined at the end of the list and at the edge of the unlocked phases.
  next: Aksara | undefined;
  nextLocked: boolean;
};

// Neighbours stop at the ends of the list instead of wrapping around.
export function getAksaraDetail(
  lessonSlug: string,
  aksaraId: string,
  completedPhases: number,
): AksaraDetail | undefined {
  const materi = getMateri(lessonSlug);
  if (!materi) return undefined;

  const index = materi.findIndex((item) => item.id === aksaraId);
  if (index === -1) return undefined;

  const unlockedCount = getUnlockedAksaraCount(lessonSlug, completedPhases);
  const nextIndex = index + 1;

  return {
    aksara: materi[index],
    position: index + 1,
    total: materi.length,
    phase: Math.floor(index / MATERI_PHASE_SIZE) + 1,
    isLastInPhase: (index + 1) % MATERI_PHASE_SIZE === 0 || index === materi.length - 1,
    locked: index >= unlockedCount,
    previous: materi[index - 1],
    next: nextIndex < unlockedCount ? materi[nextIndex] : undefined,
    nextLocked: nextIndex < materi.length && nextIndex >= unlockedCount,
  };
}
