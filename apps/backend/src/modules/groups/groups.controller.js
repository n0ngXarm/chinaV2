import { COPY } from "../../lib/copy.js";
import { getGroup, listGroups } from "./groups.service.js";

export async function getGroups(_req, res, next) {
  try {
    res.json(await listGroups());
  } catch (error) {
    next(error);
  }
}

export async function getGroupById(req, res, next) {
  try {
    const group = await getGroup(req.params.groupId);
    if (!group) return res.status(404).json({ error: COPY.groupNotFound });
    return res.json(group);
  } catch (error) {
    return next(error);
  }
}
