import assert from "node:assert/strict";
import { test } from "node:test";

import {
  validateAndScoreQuizAnswers,
  validateQuizRequest,
} from "../../src/modules/quiz/quiz.validator.js";

/*
Test cases:
1. Accept a well-formed quiz request.
2. Reject missing, blank, and malformed quiz requests.
3. Reject lessons without quiz questions.
4. Reject answer-count mismatches.
5. Reject non-numeric answer identifiers.
6. Reject duplicate questions.
7. Reject unknown questions.
8. Reject options that do not belong to the submitted question.
9. Score valid mixed correct and incorrect answers.
*/

const quizRows = [
  { question_id: 1, option_id: 11, is_correct: true },
  { question_id: 1, option_id: 12, is_correct: false },
  { question_id: 2, option_id: 21, is_correct: false },
  { question_id: 2, option_id: 22, is_correct: true },
];

test("validateQuizRequest accepts a lesson id and answers array", () => {
  assert.equal(validateQuizRequest("hsk1-l10", []), null);
});

test("validateQuizRequest rejects missing, blank, and malformed requests", async (t) => {
  const cases = [
    ["missing lesson id", undefined, []],
    ["blank lesson id", "   ", []],
    ["non-string lesson id", 10, []],
    ["missing answers", "hsk1-l10", undefined],
    ["non-array answers", "hsk1-l10", {}],
  ];

  for (const [name, lessonId, answers] of cases) {
    await t.test(name, () => {
      assert.deepEqual(validateQuizRequest(lessonId, answers), {
        statusCode: 400,
        message: "lessonId and answers are required",
      });
    });
  }
});

test("validateAndScoreQuizAnswers rejects a lesson without questions", () => {
  assert.deepEqual(validateAndScoreQuizAnswers([], []), {
    statusCode: 409,
    message: "Quiz is not available for this lesson",
  });
});

test("validateAndScoreQuizAnswers rejects an answer-count mismatch", () => {
  assert.deepEqual(
    validateAndScoreQuizAnswers([{ questionId: 1, optionId: 11 }], quizRows),
    {
      statusCode: 400,
      message: "Submit exactly one answer for every question",
    },
  );
});

test("validateAndScoreQuizAnswers rejects non-numeric answer identifiers", () => {
  assert.deepEqual(
    validateAndScoreQuizAnswers(
      [
        { questionId: "not-a-number", optionId: 11 },
        { questionId: 2, optionId: 22 },
      ],
      quizRows,
    ),
    {
      statusCode: 400,
      message: "Every answer must contain numeric questionId and optionId",
    },
  );
});

test("validateAndScoreQuizAnswers rejects duplicate questions", () => {
  assert.deepEqual(
    validateAndScoreQuizAnswers(
      [
        { questionId: 1, optionId: 11 },
        { questionId: 1, optionId: 12 },
      ],
      quizRows,
    ),
    {
      statusCode: 400,
      message: "Question is invalid or answered more than once",
    },
  );
});

test("validateAndScoreQuizAnswers rejects unknown questions", () => {
  assert.deepEqual(
    validateAndScoreQuizAnswers(
      [
        { questionId: 1, optionId: 11 },
        { questionId: 99, optionId: 22 },
      ],
      quizRows,
    ),
    {
      statusCode: 400,
      message: "Question is invalid or answered more than once",
    },
  );
});

test("validateAndScoreQuizAnswers rejects an option from another question", () => {
  assert.deepEqual(
    validateAndScoreQuizAnswers(
      [
        { questionId: 1, optionId: 22 },
        { questionId: 2, optionId: 21 },
      ],
      quizRows,
    ),
    {
      statusCode: 400,
      message: "Option does not belong to the submitted question",
    },
  );
});

test("validateAndScoreQuizAnswers scores valid answers", () => {
  assert.deepEqual(
    validateAndScoreQuizAnswers(
      [
        { questionId: 1, optionId: 11 },
        { questionId: 2, optionId: 21 },
      ],
      quizRows,
    ),
    { score: 1, total: 2 },
  );
});
