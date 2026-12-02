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
};

const NALA_AKSARA_KA: LessonIllustration = {
  src: "/assets/mascots/nala-aksara-ka.webp",
  width: 982,
  height: 656,
};

const NALA_AKSARA_ANGKA: LessonIllustration = {
  src: "/assets/mascots/nala-aksara-angka.webp",
  width: 975,
  height: 632,
};

// Lesson groups from the reference design. TODO(routes): /belajar/<slug> pages do not exist yet.
// TODO(content-review): descriptions were drafted without a Balinese language reviewer.
export const LESSONS: Lesson[] = [
  {
    slug: "aksara-wianjana",
    title: "Aksara Wianjana",
    description: "Kenali huruf konsonan aksara Bali dan cara membacanya.",
    tone: "neutral",
    illustration: NALA_AKSARA_KA,
  },
  {
    slug: "pengangge-suara",
    title: "Pengangge Suara",
    description: "Pelajari tanda vokal yang mengubah bunyi sebuah aksara.",
    tone: "sand",
    illustration: NALA_AKSARA_KA,
  },
  {
    slug: "angka",
    title: "Angka",
    description: "Kenali lambang angka Bali dari 0 sampai 9.",
    tone: "sage",
    illustration: NALA_AKSARA_ANGKA,
  },
];
