import { games, lessons, type Question } from "./content.ts";
import { curriculum, finalQuiz } from "./curriculum.ts";

export const pages = ["home", "learning", "games", "simulation", "dashboard"] as const;
export type Page = (typeof pages)[number];

export type Repeat = { answers: number[]; score: number };
export type Progress = {
  visited: number[];
  studied: number[];
  modules: Record<number, Repeat>;
  post?: Repeat;
  results: Record<number, Repeat>;
  simulation?: Repeat;
  name: string;
};
export const initial: Progress = { visited: [], studied: [], modules: {}, results: {}, name: "" };

export function finishReading(p: Progress, lesson: number): Progress {
  if (!lessons[lesson] || p.studied.includes(lesson)) return p;
  return { ...p, studied: [...p.studied, lesson] };
}

function scoreAttempt(qs: Question[], answers: number[]): Repeat | undefined {
  if (answers.length !== qs.length || !qs.every((q, i) =>
    Number.isInteger(answers[i]) && answers[i] >= 0 && answers[i] < q.choices.length)) return;
  return { answers, score: qs.filter((q, i) => q.correct === answers[i]).length };
}

export function finishModule(p: Progress, lesson: number, answers: number[]): Progress {
  if (!p.studied.includes(lesson) || !curriculum[lesson]) return p;
  const result = scoreAttempt(curriculum[lesson].assessment, answers);
  return result ? { ...p, modules: { ...p.modules, [lesson]: result } } : p;
}

export function finishFinal(p: Progress, answers: number[]): Progress {
  const result = ready(p) && scoreAttempt(finalQuiz, answers);
  return result ? { ...p, post: result } : p;
}

export const moduleCount = (p: Progress) => lessons.filter((_, i) => !!p.modules[i]).length;
export const finalActivity = lessons.length;
export const learningSteps = lessons.length + 1;
export const totalSteps = learningSteps + games.length + 1;
export const learningCompleted = (p: Progress) => moduleCount(p) + Number(!!p.post);

export function completed(p: Progress) {
  return (
    learningCompleted(p) +
    games.filter((_, i) => p.results[i]).length +
    Number(!!p.simulation)
  );
}

export const ready = (p: Progress) => moduleCount(p) === lessons.length;

export function nextStep(p: Progress): [Page, number?] {
  const next = lessons.findIndex((_, i) => !p.modules[i]);
  if (next >= 0) return ["learning", next];
  return p.post ? ["dashboard"] : ["learning", finalActivity];
}
