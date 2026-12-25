import { type Aksara, getMateri, getPhaseAksara, type MateriItem } from "@/app/belajar/aksara";

function isGlyph(item: MateriItem): item is Aksara {
  return item.kind === "glyph";
}

export type QuizQuestion = {
  id: string;
  aksara: Aksara;
  // The correct latin reading.
  answer: string;
  // Display order of the two buttons: the answer and one wrong reading.
  options: [string, string];
};

// TODO(backend): stands in for the exercise endpoint, which will send each phase's aksara with
// its correct reading. Readings come from the verified materi data, so nothing here is new
// Balinese content; only the wrong option and the button order are random.
export async function getPhaseQuiz(
  lessonSlug: string,
  phase: number,
): Promise<QuizQuestion[] | undefined> {
  // Questions show the aksara's glyph, so only single-glyph items can be asked.
  const materi = getMateri(lessonSlug)?.filter(isGlyph);
  const phaseAksara = getPhaseAksara(lessonSlug, phase).filter(isGlyph);
  // A wrong option needs at least one other aksara in the lesson.
  if (!materi || materi.length < 2 || phaseAksara.length === 0) return undefined;

  return phaseAksara.map((aksara) => {
    const others = materi.filter((item) => item.id !== aksara.id);
    const wrong = others[Math.floor(Math.random() * others.length)].latin;
    const answerFirst = Math.random() < 0.5;

    return {
      id: aksara.id,
      aksara,
      answer: aksara.latin,
      options: answerFirst ? [aksara.latin, wrong] : [wrong, aksara.latin],
    };
  });
}
