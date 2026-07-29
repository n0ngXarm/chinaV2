import { config } from "../lib/config.js";
import { COPY } from "../lib/copy.js";

export function errorHandler(err, _req, res, _next) {
  if (
    err.code === config.cors.rejectedErrorCode
    && err.statusCode === config.cors.rejectedStatusCode
  ) {
    return res.status(config.cors.rejectedStatusCode).json({ error: COPY.forbidden });
  }

  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: COPY.payloadTooLarge });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: COPY.invalidJsonPayload });
  }

  console.error(COPY.unhandledErrorPrefix, err);

  const body = { error: COPY.internalServerError };
  if (config.nodeEnv !== "production") body.message = err.message;
  return res.status(500).json(body);
}
