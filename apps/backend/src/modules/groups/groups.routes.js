import { Router } from "express";

import { getGroupById, getGroups } from "./groups.controller.js";

const router = Router();

router.get("/", getGroups);
router.get("/:groupId", getGroupById);

export default router;
