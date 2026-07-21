import { COPY } from "../../lib/copy.js";

export function validateQuizRequest(lessonId, answers) {
  if (typeof lessonId !== "string" || !lessonId.trim() || !Array.isArray(answers)) {
    return { statusCode: 400, message: COPY.quizRequestRequired };
  }
  return null;
}

export function validateAndScoreQuizAnswers(answers, rows) {
  const questionIds = new Set(rows.map((row) => Number(row.question_id)));
  if (questionIds.size === 0) {
    return { statusCode: 409, message: COPY.quizUnavailable };
  }
  if (answers.length !== questionIds.size) {
    return { statusCode: 400, message: COPY.quizAnswerCount };
  }

  const options = new Map(rows.map((row) => [
    `${Number(row.question_id)}:${Number(row.option_id)}`,
    Boolean(row.is_correct),
  ]));
  const submittedQuestions = new Set();
  let score = 0;

  for (const answer of answers) {
    const questionId = Number(answer?.questionId);
    const optionId = Number(answer?.optionId);
    if (!Number.isSafeInteger(questionId) || !Number.isSafeInteger(optionId)) {
      return { statusCode: 400, message: COPY.quizAnswerNumeric };
    }
    if (!questionIds.has(questionId) || submittedQuestions.has(questionId)) {
      return { statusCode: 400, message: COPY.quizQuestionInvalid };
    }
    const answerKey = `${questionId}:${optionId}`;
    if (!options.has(answerKey)) {
      return { statusCode: 400, message: COPY.quizOptionInvalid };
    }
    submittedQuestions.add(questionId);
    if (options.get(answerKey)) score += 1;
  }

  return { score, total: questionIds.size };
}
