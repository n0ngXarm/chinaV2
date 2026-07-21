// routes/index.ts — register all API routers on the Express app
import type { Express } from "express";
// import projectRoutes from "./project.routes";

export function registerRoutes(app: Express) {
  app.get("/health", (_req, res) => res.json({ ok: true, status: "healthy" }));
  // app.use("/api/projects", projectRoutes);
}
