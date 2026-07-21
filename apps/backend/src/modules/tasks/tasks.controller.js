import { listTasks } from "./tasks.service.js";

export async function getTasks(_req, res, next) {
  try {
    res.json(await listTasks());
  } catch (error) {
    next(error);
  }
}
