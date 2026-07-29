import { query } from "../../lib/db.js";

export function findLessons({ book, group }) {
  const conditions = [];
  const params = [];

  if (book) {
    params.push(book);
    conditions.push(`l.book_id = $${params.length}`);
  }

  if (group) {
    params.push(group);
    conditions.push(`gl.group_id = $${params.length}`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const joinClause = group
    ? `JOIN group_lessons gl ON gl.lesson_id = l.id`
    : `LEFT JOIN group_lessons gl ON gl.lesson_id = l.id`;

  return query(
    `
      SELECT DISTINCT
        l.id, l.book_id, l.lesson_number, l.title_zh, l.title_th, l.page_start, l.sort_order,
        gl.group_id AS group_id,
        (SELECT COUNT(*) FROM vocabulary v WHERE v.lesson_id = l.id)::int AS vocab_count,
        (SELECT COUNT(*) FROM grammar_points gp WHERE gp.lesson_id = l.id)::int AS grammar_count,
        (SELECT COUNT(*) FROM dialogues d WHERE d.lesson_id = l.id)::int AS dialogue_count,
        (SELECT COUNT(*) FROM quiz_questions qq WHERE qq.lesson_id = l.id)::int AS quiz_count
      FROM lessons l
      ${joinClause}
      ${where}
      ORDER BY l.sort_order ASC
    `,
    params,
  );
}

export function findLessonsByLevel(level) {
  return query(
    `
      SELECT
        l.id, l.book_id, l.lesson_number, l.title_zh, l.title_th, l.page_start, l.sort_order,
        gl.group_id AS group_id,
        (SELECT COUNT(*) FROM vocabulary v WHERE v.lesson_id = l.id)::int AS vocab_count,
        (SELECT COUNT(*) FROM grammar_points gp WHERE gp.lesson_id = l.id)::int AS grammar_count,
        (SELECT COUNT(*) FROM dialogues d WHERE d.lesson_id = l.id)::int AS dialogue_count,
        (SELECT COUNT(*) FROM quiz_questions qq WHERE qq.lesson_id = l.id)::int AS quiz_count
      FROM lessons l
      LEFT JOIN group_lessons gl ON gl.lesson_id = l.id
      WHERE l.book_id = $1
      ORDER BY l.sort_order ASC
    `,
    [level],
  );
}

export function findLesson(lessonId) {
  return query(
    `SELECT l.id, l.book_id, l.lesson_number, l.title_zh, l.title_th, l.page_start FROM lessons l WHERE l.id = $1`,
    [lessonId],
  );
}

export function findVocabulary(lessonId) {
  return query(
    `SELECT id, hanzi, pinyin, thai, example, sort_order FROM vocabulary WHERE lesson_id = $1 ORDER BY sort_order ASC, id ASC`,
    [lessonId],
  );
}

export function findGrammar(lessonId) {
  return query(
    `SELECT id, pattern, explanation, example, sort_order FROM grammar_points WHERE lesson_id = $1 ORDER BY sort_order ASC, id ASC`,
    [lessonId],
  );
}

export function findDialogues(lessonId) {
  return query(
    `SELECT id, speaker, hanzi, pinyin, thai, sort_order FROM dialogues WHERE lesson_id = $1 ORDER BY sort_order ASC, id ASC`,
    [lessonId],
  );
}

export function findQuizRows(lessonId) {
  return query(
    `
      SELECT q.id AS question_id, q.question, o.id AS option_id, o.label
      FROM quiz_questions q
      JOIN quiz_options o ON o.question_id = q.id
      WHERE q.lesson_id = $1
      ORDER BY q.sort_order ASC, q.id ASC, o.sort_order ASC, o.id ASC
    `,
    [lessonId],
  );
}
