// src/index.ts — server entry: create app, register middleware, start
import express from "express";
import { config } from "./lib/config";
import { requestLogger } from "./middleware/requestLogger";
import { errorHandler } from "./middleware/errorHandler";
import { registerRoutes } from "./routes";

const app = express();

// Core middleware
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Routes
registerRoutes(app);

// Error handler — MUST be last
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`[server] listening on port ${config.port} (${config.env})`);
});

export { app };
