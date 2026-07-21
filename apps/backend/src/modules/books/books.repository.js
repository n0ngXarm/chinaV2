import { query } from "../../lib/db.js";

export function findBooks() {
  return query(`
    SELECT id, name, total_lessons, sort_order
    FROM lesson_books
    ORDER BY sort_order ASC
  `);
}
