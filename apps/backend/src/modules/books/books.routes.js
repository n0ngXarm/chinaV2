import { Router } from "express";

import { getBooks } from "./books.controller.js";

const router = Router();

router.get("/", getBooks);

export default router;
