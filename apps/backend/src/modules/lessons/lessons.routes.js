import { Router } from "express";

import {
  getLessonById,
  getLessonDialogues,
  getLessonGrammar,
  getLessonQuiz,
  getLessons,
  getLessonsByHskLevel,
  getLessonVocabulary,
} from "./lessons.controller.js";

const router = Router();

router.get("/", getLessons);
router.get("/hsk/:level", getLessonsByHskLevel);
router.get("/:lessonId", getLessonById);
router.get("/:lessonId/vocabulary", getLessonVocabulary);
router.get("/:lessonId/grammar", getLessonGrammar);
router.get("/:lessonId/dialogues", getLessonDialogues);
router.get("/:lessonId/quiz", getLessonQuiz);

export default router;
