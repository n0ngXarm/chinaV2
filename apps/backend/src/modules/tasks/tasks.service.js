import { findTasks } from "./tasks.repository.js";

export function listTasks() {
  return findTasks();
}
