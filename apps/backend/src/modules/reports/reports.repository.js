import { query } from "../../lib/db.js";

export function createAnonymousReport({ category, severity, description, steps }) {
  return query(
    `
      INSERT INTO issue_reports (category, severity, description, steps)
      VALUES ($1, $2, $3, $4)
      RETURNING id
    `,
    [category, severity, description, steps],
  );
}
