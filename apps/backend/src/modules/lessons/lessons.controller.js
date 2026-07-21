import { COPY } from "../../lib/copy.js";
import {
  getDialogues,
  getGrammar,
  getLesson,
  getQuiz,
  getVocabulary,
  listLessons,
  listLessonsByHskLevel,
} from "./lessons.service.js";

export async function getLessons(req, res, next) {
  try {
    res.json(await listLessons({
      book: req.query.book,
      group: req.query.group,
    }));
  } catch (error) {
    next(error);
  }
}

export async function getLessonsByHskLevel(req, res, next) {
  try {
    res.json(await listLessonsByHskLevel(req.params.level));
  } catch (error) {
    next(error);
  }
}

export async function getLessonById(req, res, next) {
  try {
    const lesson = await getLesson(req.params.lessonId);
    if (!lesson) return res.status(404).json({ error: COPY.lessonNotFound });
    return res.json(lesson);
  } catch (error) {
    return next(error);
  }
}

export async function getLessonVocabulary(req, res, next) {
  try {
    res.json(await getVocabulary(req.params.lessonId));
  } catch (error) {
    next(error);
  }
}

export async function getLessonGrammar(req, res, next) {
  try {
    res.json(await getGrammar(req.params.lessonId));
  } catch (error) {
    next(error);
  }
}

export async function getLessonDialogues(req, res, next) {
  try {
    res.json(await getDialogues(req.params.lessonId));
  } catch (error) {
    next(error);
  }
}

export async function getLessonQuiz(req, res, next) {
  try {
    res.json(await getQuiz(req.params.lessonId));
  } catch (error) {
    next(error);
  }
}
