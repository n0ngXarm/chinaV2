import { query } from "../../lib/db.js";

export function findTasks() {
  return query(`
    SELECT
      t.id, t.group_id, t.title, t.owner, t.status, t.due_label, t.sort_order,
      g.name AS group_name
    FROM group_tasks t
    JOIN project_groups g ON g.id = t.group_id
    ORDER BY g.sort_order ASC, t.sort_order ASC
  `);
}
