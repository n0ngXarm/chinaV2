import { COPY } from "../../lib/copy.js";
import { getHealthStatus } from "./health.service.js";

export async function getHealth(_req, res) {
  try {
    res.json(await getHealthStatus());
  } catch (error) {
    res.status(503).json({
      service: COPY.serviceName,
      database: COPY.databaseError,
      message: error.message,
    });
  }
}
