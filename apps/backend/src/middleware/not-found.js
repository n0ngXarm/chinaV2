import { COPY } from "../lib/copy.js";

export function notFoundHandler(_req, res) {
  res.status(404).json({ error: COPY.notFound });
}
