import { query } from "../../lib/db.js";

export function findQuizLesson(lessonId) {
  return query(
    `SELECT id, (SELECT COUNT(*) FROM quiz_questions WHERE lesson_id = $1)::int AS quiz_total FROM lessons WHERE id = $1`,
    [lessonId],
  );
}

export function findQuizOptions(lessonId) {
  return query(
    `
      SELECT q.id AS question_id, o.id AS option_id, o.is_correct
      FROM quiz_options o
      JOIN quiz_questions q ON q.id = o.question_id
      WHERE q.lesson_id = $1
      ORDER BY q.id, o.id
    `,
    [lessonId],
  );
}
