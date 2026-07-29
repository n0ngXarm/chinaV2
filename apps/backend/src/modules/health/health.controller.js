import { COPY } from "../../lib/copy.js";
import { getHealthStatus } from "./health.service.js";

export function createGetHealth({ healthStatus = getHealthStatus, logger = console } = {}) {
  return async function getHealthHandler(_req, res) {
    try {
      res.json(await healthStatus());
    } catch (error) {
      logger.error(COPY.healthCheckErrorPrefix, error);
      res.status(503).json({
        service: COPY.serviceName,
        database: COPY.databaseError,
        message: COPY.healthUnavailable,
      });
    }
  };
}

export const getHealth = createGetHealth();
