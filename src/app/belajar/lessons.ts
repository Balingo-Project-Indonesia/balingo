export type LessonTone = "neutral" | "sand" | "sage";

export type LessonIllustration = {
  src: string;
  width: number;
  height: number;
};

export type Lesson = {
  slug: string;
  title: string;
  description: string;
  tone: LessonTone;
  illustration: LessonIllustration;
  levelCount: number;
};

const NALA_AKSARA_KA: LessonIllustration = {
  src: "/assets/mascots/nala-aksara-ka.webp",
  width: 533,
  height: 622,
};

const NALA_AKSARA_ANGKA: LessonIllustration = {
  src: "/assets/mascots/nala-aksara-angka.webp",
  width: 596,
  height: 613,
};

// Lesson groups from the reference design; each opens its level map at /belajar/<slug>.
// TODO(content-review): descriptions were drafted without a Balinese language reviewer.
// TODO(content): levelCount mirrors the 9 levels in the design until real lesson content exists.
export const LESSONS: Lesson[] = [
  {
    slug: "aksara-wianjana",
    title: "Aksara Wianjana",
    description: "Kenali huruf konsonan aksara Bali dan cara membacanya.",
    tone: "neutral",
    illustration: NALA_AKSARA_KA,
    levelCount: 9,
  },
  {
    slug: "pengangge-suara",
    title: "Pengangge Suara",
    description: "Pelajari tanda vokal yang mengubah bunyi sebuah aksara.",
    tone: "sand",
    illustration: NALA_AKSARA_KA,
    levelCount: 9,
  },
  {
    slug: "angka",
    title: "Angka",
    description: "Kenali lambang angka Bali dari 0 sampai 9.",
    tone: "sage",
    illustration: NALA_AKSARA_ANGKA,
    levelCount: 9,
  },
];

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug);
}
