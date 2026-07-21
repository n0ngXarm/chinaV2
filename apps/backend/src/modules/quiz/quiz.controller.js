import { submitQuiz } from "./quiz.service.js";
import { validateQuizRequest } from "./quiz.validator.js";

export async function postQuizSubmission(req, res, next) {
  try {
    const { lessonId, answers } = req.body;
    const validationError = validateQuizRequest(lessonId, answers);
    if (validationError) {
      return res.status(validationError.statusCode).json({ error: validationError.message });
    }

    const result = await submitQuiz({ lessonId, answers });
    if (result.message) {
      return res.status(result.statusCode).json({ error: result.message });
    }

    return res.json(result.data);
  } catch (error) {
    return next(error);
  }
}
