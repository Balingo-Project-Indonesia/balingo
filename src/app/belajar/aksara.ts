export type SpeechLevel = "andap" | "madia" | "alus";

export type GlyphImage = { src: string; width: number; height: number };

// A single exported glyph: a letter or a numeral.
export type Aksara = {
  kind: "glyph";
  // Matches the image file name in the set's asset folder.
  id: string;
  latin: string;
  image: GlyphImage;
  // Only for items that are words, such as numeral names; letters have no speech level.
  speechLevel?: SpeechLevel;
};

function aksara(id: string, latin: string, width: number, height: number): Aksara {
  return { kind: "glyph", id, latin, image: { src: `/assets/aksara/${id}.png`, width, height } };
}

function angka(id: string, latin: string, width: number, height: number, speechLevel: SpeechLevel): Aksara {
  return {
    kind: "glyph",
    id,
    latin,
    speechLevel,
    image: { src: `/assets/angka/${id}.png`, width, height },
  };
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

// Balinese numerals 1 to 10, with the names shown in the reference design.
// TODO(content-review): names and their speech level still need a Balinese language reviewer.
// "nem" is the design's label for six; its glyph file is named nenem.
export const ANGKA: Aksara[] = [
  angka("sa", "sa", 543, 349, "andap"),
  angka("dua", "dua", 260, 405, "andap"),
  angka("telu", "telu", 276, 397, "andap"),
  angka("papat", "papat", 255, 378, "andap"),
  angka("lima", "lima", 172, 393, "andap"),
  angka("nenem", "nem", 320, 301, "andap"),
  angka("pitu", "pitu", 410, 313, "andap"),
  angka("kutus", "kutus", 344, 339, "andap"),
  angka("sia", "sia", 392, 354, "andap"),
  angka("dasa", "dasa", 645, 294, "andap"),
];

// Where a vowel mark sits against the consonant, drawn as dots: above it (ulu, pepet), before it
// (taleng), hanging below its end (suku), or on both sides (taleng-tedong).
export type PenganggeLayout = "above" | "before" | "below" | "around";

export type PenganggeMark = GlyphImage & {
  // Design pixels per exported pixel on the 295px reference card. The icons were exported at
  // different scales, so each carries its own to match the reference.
  scale: number;
};

// A vowel mark (pengangge suara) shown against a placeholder consonant.
export type Pengangge = {
  kind: "pengangge";
  id: string;
  // The mark's name, used as its label like an aksara's latin reading.
  latin: string;
  // The vowel the mark gives the consonant.
  sound: string;
  layout: PenganggeLayout;
  // In reading order; taleng-tedong is built from two marks.
  marks: PenganggeMark[];
};

export type MateriItem = Aksara | Pengangge;

function suaraMark(id: string, width: number, height: number, scale: number): PenganggeMark {
  return { src: `/assets/suara/${id}.png`, width, height, scale };
}

// The icons already carry their white outline, unlike the aksara exports.
export const PENGANGGE_DOTS = suaraMark("titik-titik", 125, 34, 0.575);
const TALENG = suaraMark("taleng", 153, 292, 0.47);

// Names, sounds and order as in the reference design.
// TODO(content-review): the design writes taleng's vowel as "e" and pepet's as "ē"; confirm the
// romanization with a Balinese language reviewer. Marks are script, so they have no speech level.
export const PENGANGGE_SUARA: Pengangge[] = [
  {
    kind: "pengangge",
    id: "ulu",
    latin: "ulu",
    sound: "i",
    layout: "above",
    marks: [suaraMark("ulu", 149, 148, 0.5)],
  },
  { kind: "pengangge", id: "taleng", latin: "taleng", sound: "e", layout: "before", marks: [TALENG] },
  {
    kind: "pengangge",
    id: "pepet",
    latin: "pepet",
    sound: "ē",
    layout: "above",
    marks: [suaraMark("pepet", 224, 145, 0.45)],
  },
  {
    kind: "pengangge",
    id: "suku",
    latin: "suku",
    sound: "u",
    layout: "below",
    marks: [suaraMark("suku", 98, 178, 0.4)],
  },
  {
    kind: "pengangge",
    id: "taleng-tedong",
    latin: "taleng-tedong",
    sound: "o",
    layout: "around",
    marks: [TALENG, suaraMark("tedong", 146, 178, 0.455)],
  },
];

export type MateriSet = {
  items: MateriItem[];
  // Noun for one item in labels: "Aksara ha", "Angka sa".
  itemLabel: string;
  // Each set is exported at its own scale; this is the set's scale against the aksara exports,
  // so cards draw every set's strokes at the same weight.
  glyphScale: number;
  // Phased materi opens six items at a time, each phase ending in a quiz; unphased is all open.
  phased: boolean;
  // Compact cards fill a 3/4-column grid; large cards, with more inside, a 2/3-column one.
  cardSize: "compact" | "large";
};

// Only lessons with study material get a /belajar/<slug>/materi page.
const MATERI_BY_LESSON: Partial<Record<string, MateriSet>> = {
  "aksara-wianjana": {
    items: AKSARA_WIANJANA,
    itemLabel: "Aksara",
    glyphScale: 1,
    phased: true,
    cardSize: "compact",
  },
  // TODO(flow): the angka study flow is not settled, so every card is open and there is no quiz.
  angka: {
    items: ANGKA,
    itemLabel: "Angka",
    // In the reference, "dasa" (645px wide) fills about 78% of a card that "ha" (240px) fills 80% of.
    glyphScale: 830 / 300,
    phased: false,
    cardSize: "compact",
  },
  // TODO(flow): as for angka, every card is open and there is no quiz yet.
  "pengangge-suara": {
    items: PENGANGGE_SUARA,
    itemLabel: "Pengangge",
    // Marks carry their own scale (PenganggeMark.scale).
    glyphScale: 1,
    phased: false,
    cardSize: "large",
  },
};

export const LESSON_SLUGS_WITH_MATERI = Object.keys(MATERI_BY_LESSON);

export function getMateriSet(lessonSlug: string): MateriSet | undefined {
  return MATERI_BY_LESSON[lessonSlug];
}

export function getMateri(lessonSlug: string): MateriItem[] | undefined {
  return getMateriSet(lessonSlug)?.items;
}

// Materi is studied in phases; each phase ends with an exercise that unlocks the next one.
const MATERI_PHASE_SIZE = 6;

// Finished phases and the first unfinished one are open, matching the level path's rule,
// so the open aksara are always a prefix of the list. Unphased materi is open in full.
export function getUnlockedAksaraCount(lessonSlug: string, completedPhases: number): number {
  const set = getMateriSet(lessonSlug);
  if (!set) return 0;
  if (!set.phased) return set.items.length;
  return Math.min((completedPhases + 1) * MATERI_PHASE_SIZE, set.items.length);
}

// Unphased materi has no phases, and so no phase quizzes.
export function getMateriPhaseCount(lessonSlug: string): number {
  const set = getMateriSet(lessonSlug);
  return set?.phased ? Math.ceil(set.items.length / MATERI_PHASE_SIZE) : 0;
}

// `phase` is 1-based; an empty list means the lesson or phase does not exist.
export function getPhaseAksara(lessonSlug: string, phase: number): MateriItem[] {
  const start = (phase - 1) * MATERI_PHASE_SIZE;
  return (getMateri(lessonSlug) ?? []).slice(start, start + MATERI_PHASE_SIZE);
}

export type AksaraDetail = {
  aksara: MateriItem;
  // 1-based, for "Aksara 1 dari 18".
  position: number;
  total: number;
  // 1-based phase the aksara belongs to; in phased materi its last aksara leads on to that
  // phase's exercise. Always false for unphased materi.
  phase: number;
  isLastInPhase: boolean;
  // True when the aksara sits in a phase the learner has not unlocked yet.
  locked: boolean;
  previous: MateriItem | undefined;
  // Undefined at the end of the list and at the edge of the unlocked phases.
  next: MateriItem | undefined;
  nextLocked: boolean;
};

// Neighbours stop at the ends of the list instead of wrapping around.
export function getAksaraDetail(
  lessonSlug: string,
  aksaraId: string,
  completedPhases: number,
): AksaraDetail | undefined {
  const set = getMateriSet(lessonSlug);
  if (!set) return undefined;
  const materi = set.items;

  const index = materi.findIndex((item) => item.id === aksaraId);
  if (index === -1) return undefined;

  const unlockedCount = getUnlockedAksaraCount(lessonSlug, completedPhases);
  const nextIndex = index + 1;

  return {
    aksara: materi[index],
    position: index + 1,
    total: materi.length,
    phase: Math.floor(index / MATERI_PHASE_SIZE) + 1,
    isLastInPhase:
      set.phased && ((index + 1) % MATERI_PHASE_SIZE === 0 || index === materi.length - 1),
    locked: index >= unlockedCount,
    previous: materi[index - 1],
    next: nextIndex < unlockedCount ? materi[nextIndex] : undefined,
    nextLocked: nextIndex < materi.length && nextIndex >= unlockedCount,
  };
}
