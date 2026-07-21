import { Router } from "express";

import { postQuizSubmission } from "./quiz.controller.js";

const router = Router();

router.post("/submit", postQuizSubmission);

export default router;
