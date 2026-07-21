import { pool } from "../../lib/db.js";

export async function checkDatabaseConnection() {
  await pool.query("SELECT 1");
}
