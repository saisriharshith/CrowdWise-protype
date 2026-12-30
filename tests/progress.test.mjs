import assert from "node:assert/strict";
import test from "node:test";
import { games, lessons } from "../src/content.ts";
import { curriculum, finalQuiz } from "../src/curriculum.ts";
import { completed, finalActivity, finishFinal, finishModule, finishReading, initial, learningCompleted, learningSteps, moduleCount, nextStep, ready, totalSteps } from "../src/progress.ts";

test("a module needs reading confirmation and a complete attempt; retries replace its score", () => {
  for (const [i, unit] of curriculum.entries()) {
    const right = unit.assessment.map((q) => q.correct);
    const wrong = unit.assessment.map((q) => (q.correct + 1) % q.choices.length);
    assert.equal(finishModule(initial, i, right), initial);
    const studied = finishReading(initial, i);
    assert.equal(moduleCount(studied), 0);
    assert.equal(finishModule(studied, i, []), studied);
    assert.equal(finishModule(studied, i, [0, 100]), studied);
    const done = finishModule(studied, i, wrong);
    assert.equal(moduleCount(done), 1);
    assert.equal(done.modules[i].score, 0);
    const retry = finishModule(done, i, right);
    assert.equal(moduleCount(retry), 1);
    assert.equal(retry.modules[i].score, right.length);
  }
});

test("the final requires every module but no optional practice", () => {
  const answers = finalQuiz.map((q) => q.correct);
  let all = initial;
  for (const [i, unit] of curriculum.entries()) {
    assert.equal(ready(all), false);
    assert.equal(finishFinal(all, answers), all);
    assert.deepEqual(nextStep(all), ["learning", i]);
    all = finishModule(finishReading(all, i), i, unit.assessment.map((q) => q.correct));
  }
  assert.equal(ready(all), true);
  assert.deepEqual(nextStep(all), ["learning", finalActivity]);
  assert.equal(finishFinal(all, answers.slice(1)), all);
  const done = finishFinal(all, answers);
  assert.equal(done.post.score, lessons.length);
  assert.equal(learningCompleted(done), learningSteps);
  assert.equal(completed(done), totalSteps - games.length - 1);
  assert.deepEqual(nextStep(done), ["dashboard"]);
});

test("optional practice and visits do not affect course progress", () => {
  const zero = { score: 0, answers: [] };
  const progress = { ...initial, name: "Guest", visited: [0, 1, 2], simulation: zero, results: { 1: zero, 9: zero } };
  assert.equal(completed(progress), 2);
  assert.equal(learningCompleted(progress), 0);
  assert.equal(ready(progress), false);
  assert.deepEqual(nextStep(progress), ["learning", 0]);
});

test("curriculum has independent module questions, a visual question and distinct final questions", () => {
  const moduleQuestions = curriculum.flatMap((unit) => unit.assessment);
  const prompts = [...moduleQuestions, ...finalQuiz].map((q) => q.prompt[0]);
  assert.equal(curriculum.length, lessons.length);
  assert.equal(finalQuiz.length, lessons.length);
  assert.ok(curriculum.every((unit) => unit.assessment.length === 2 && unit.objectives.length > 0));
  assert.ok(moduleQuestions.some((q) => q.visual?.alt[1]));
  assert.equal(new Set(prompts).size, prompts.length);
});
