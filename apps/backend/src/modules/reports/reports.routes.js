import { Router } from "express";

import { postReport } from "./reports.controller.js";

const router = Router();

router.post("/", postReport);

export default router;
