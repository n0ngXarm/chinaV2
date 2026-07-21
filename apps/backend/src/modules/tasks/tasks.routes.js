import { Router } from "express";

import { getTasks } from "./tasks.controller.js";

const router = Router();

router.get("/", getTasks);

export default router;
