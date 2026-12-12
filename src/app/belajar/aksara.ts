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

export type AksaraDetail = {
  aksara: Aksara;
  // 1-based, for "Aksara 1 dari 18".
  position: number;
  total: number;
  previous: Aksara | undefined;
  next: Aksara | undefined;
};

// Neighbours stop at the ends of the list instead of wrapping around.
export function getAksaraDetail(lessonSlug: string, aksaraId: string): AksaraDetail | undefined {
  const materi = getMateri(lessonSlug);
  if (!materi) return undefined;

  const index = materi.findIndex((item) => item.id === aksaraId);
  if (index === -1) return undefined;

  return {
    aksara: materi[index],
    position: index + 1,
    total: materi.length,
    previous: materi[index - 1],
    next: materi[index + 1],
  };
}
