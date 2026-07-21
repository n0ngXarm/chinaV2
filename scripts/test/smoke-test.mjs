#!/usr/bin/env node

import assert from "node:assert/strict";

const api = (process.env.API_URL || "http://127.0.0.1:5101").replace(/\/$/, "");
const host = process.env.FRONTEND_HOST || "127.0.0.1";

async function json(path, options) {
  const response = await fetch(`${api}${path}`, options);
  const body = await response.json().catch(() => ({}));
  return { response, body };
}

const health = await json("/health");
assert.equal(health.response.status, 200);
assert.equal(health.body.database, "ok");

const books = await json("/api/books");
assert.equal(books.response.status, 200);
assert.equal(books.body.length, 3);

const groups = await json("/api/groups");
assert.equal(groups.response.status, 200);
assert.equal(groups.body.length, 5);
assert.equal(groups.body.reduce((sum, group) => sum + group.members.length, 0), 17);

const lessons = await json("/api/lessons");
assert.equal(lessons.response.status, 200);
assert.equal(lessons.body.length, 48);

const lesson = await json("/api/lessons/hsk1-l10");
assert.equal(lesson.response.status, 200);
assert.equal(lesson.body.quiz.length, 3);
for (const question of lesson.body.quiz) {
  for (const option of question.options) assert.equal("is_correct" in option, false, "answer key leaked");
}

const incompleteQuiz = await json("/api/quiz/submit", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ lessonId: "hsk1-l10", answers: [] }),
});
assert.equal(incompleteQuiz.response.status, 400);

const validQuiz = await json("/api/quiz/submit", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    lessonId: "hsk1-l10",
    answers: lesson.body.quiz.map((question) => ({ questionId: question.id, optionId: question.options[0].id })),
  }),
});
assert.equal(validQuiz.response.status, 200);
assert.equal(validQuiz.body.total, 3);
assert.ok(validQuiz.body.score >= 0 && validQuiz.body.score <= 3);

const missingLessonQuiz = await json("/api/quiz/submit", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ lessonId: "missing", answers: [] }),
});
assert.equal(missingLessonQuiz.response.status, 404);

const disabledProgressWrite = await json("/api/progress/anonymous/lessons/hsk1-l10", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ completed: true, score: validQuiz.body.score }),
});
assert.equal(disabledProgressWrite.response.status, 410);

const disabledProgressRead = await json("/api/progress/anonymous");
assert.equal(disabledProgressRead.response.status, 410);

for (let port = 8101; port <= 8106; port += 1) {
  const response = await fetch(`http://${host}:${port}/`);
  assert.equal(response.status, 200, `frontend ${port} unavailable`);
  const html = await response.text();
  assert.match(html, /id="root"/);
}

console.log("✅ smoke test passed: API, stateless quiz, disabled learner tracking, and frontends 8101-8106");
