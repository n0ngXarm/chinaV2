import pg from "pg";

import { config } from "./config.js";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: config.database.connectionString,
  max: config.database.maxConnections,
  idleTimeoutMillis: config.database.idleTimeoutMillis,
});

export async function query(text, params = []) {
  const result = await pool.query(text, params);
  return result.rows;
}
