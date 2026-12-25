import { type Aksara, getMateri, getPhaseAksara } from "@/app/belajar/aksara";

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
  const materi = getMateri(lessonSlug);
  const phaseAksara = getPhaseAksara(lessonSlug, phase);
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
