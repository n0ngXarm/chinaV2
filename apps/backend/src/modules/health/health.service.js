import { COPY } from "../../lib/copy.js";
import { checkDatabaseConnection } from "./health.repository.js";

export async function getHealthStatus() {
  await checkDatabaseConnection();
  return { service: COPY.serviceName, database: COPY.databaseOk };
}
