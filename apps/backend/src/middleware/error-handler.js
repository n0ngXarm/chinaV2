import { config } from "../lib/config.js";
import { COPY } from "../lib/copy.js";

export function errorHandler(err, _req, res, _next) {
  console.error(COPY.unhandledErrorPrefix, err);
  const body = { error: COPY.internalServerError };
  if (config.nodeEnv !== "production") body.message = err.message;
  res.status(500).json(body);
}
