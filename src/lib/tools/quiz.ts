import type { QuizQuestion } from "@/data/lifestyle-quiz";

export const fitBands = [
  { min: 16, title: "A workable starting plan", advice: "Your answers describe several supports already in place. Meet individual dogs and discuss your routine with a rescue or responsible breeder; a score cannot promise a match." },
  { min: 10, title: "Some planning to do", advice: "There are useful foundations here, along with areas to work through. Turn those uncertainties into practical plans before making a decision." },
  { min: 0, title: "Build support before deciding", advice: "This may be a good moment to gather help, try a care routine, and revisit the decision later. Unresolved logistics are not a judgment of you." },
] as const;

export function scoreQuiz(questions: readonly QuizQuestion[], answers: Readonly<Record<string, string>>) {
  const breakdown = questions.map((question) => {
    const answer = question.answers.find((choice) => choice.id === answers[question.id]) ?? null;
    return { question, answer };
  });
  const answered = breakdown.filter((item) => item.answer !== null).length;
  const total = breakdown.reduce((sum, item) => sum + (item.answer?.points ?? 0), 0);
  return {
    total,
    maxScore: questions.length * 2,
    answered,
    complete: answered === questions.length,
    band: fitBands.find((band) => total >= band.min)!,
    planningAreas: breakdown.filter((item) => item.answer && item.answer.points < 2).map((item) => item.question.area),
    breakdown,
  };
}
