import {
  findDialogues,
  findGrammar,
  findLesson,
  findLessons,
  findLessonsByLevel,
  findQuizRows,
  findVocabulary,
} from "./lessons.repository.js";

function buildQuiz(quizRows) {
  const quizMap = new Map();
  for (const row of quizRows) {
    if (!quizMap.has(row.question_id)) {
      quizMap.set(row.question_id, {
        id: row.question_id,
        question: row.question,
        options: [],
      });
    }
    quizMap.get(row.question_id).options.push({
      id: row.option_id,
      label: row.label,
    });
  }
  return Array.from(quizMap.values());
}

export function listLessons(filters) {
  return findLessons(filters);
}

export function listLessonsByHskLevel(rawLevel) {
  let level = rawLevel.toUpperCase();
  if (!level.startsWith("HSK")) {
    level = "HSK" + level;
  }
  return findLessonsByLevel(level);
}

export async function getLesson(lessonId) {
  const lessons = await findLesson(lessonId);
  if (lessons.length === 0) return null;

  const [vocabulary, grammar, dialogues, quizRows] = await Promise.all([
    findVocabulary(lessonId),
    findGrammar(lessonId),
    findDialogues(lessonId),
    findQuizRows(lessonId),
  ]);

  return {
    ...lessons[0],
    vocabulary,
    grammar,
    dialogues,
    quiz: buildQuiz(quizRows),
  };
}

export function getVocabulary(lessonId) {
  return findVocabulary(lessonId);
}

export function getGrammar(lessonId) {
  return findGrammar(lessonId);
}

export function getDialogues(lessonId) {
  return findDialogues(lessonId);
}

export async function getQuiz(lessonId) {
  return buildQuiz(await findQuizRows(lessonId));
}
