import { COPY } from "../../lib/copy.js";
import { findQuizLesson, findQuizOptions } from "./quiz.repository.js";
import { validateAndScoreQuizAnswers } from "./quiz.validator.js";

export async function submitQuiz({ lessonId, answers }) {
  const lessons = await findQuizLesson(lessonId);
  if (lessons.length === 0) {
    return { statusCode: 404, message: COPY.lessonNotFound };
  }

  const rows = await findQuizOptions(lessonId);
  const result = validateAndScoreQuizAnswers(answers, rows);
  if (result.message) return result;

  return {
    data: {
      lessonId,
      score: result.score,
      total: result.total,
    },
  };
}
