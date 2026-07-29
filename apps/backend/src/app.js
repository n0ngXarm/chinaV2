import cors from "cors";
import express from "express";

import { config } from "./lib/config.js";
import { COPY } from "./lib/copy.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import booksRouter from "./modules/books/books.routes.js";
import dashboardRouter from "./modules/dashboard/dashboard.routes.js";
import groupsRouter from "./modules/groups/groups.routes.js";
import healthRouter from "./modules/health/health.routes.js";
import lessonsRouter from "./modules/lessons/lessons.routes.js";
import quizRouter from "./modules/quiz/quiz.routes.js";
import reportsRouter from "./modules/reports/reports.routes.js";
import tasksRouter from "./modules/tasks/tasks.routes.js";

const app = express();

app.disable("x-powered-by");
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || config.cors.allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error(COPY.corsOriginRejected);
      error.code = config.cors.rejectedErrorCode;
      error.statusCode = config.cors.rejectedStatusCode;
      return callback(error);
    },
  }),
);
app.use(express.json({ limit: config.jsonLimit }));

app.use("/health", healthRouter);
app.use("/api/books", booksRouter);
app.use("/api/groups", groupsRouter);
app.use("/api/lessons", lessonsRouter);
app.use("/api/quiz", quizRouter);
app.use("/api/reports", reportsRouter);
app.use("/api/tasks", tasksRouter);
app.use("/api/dashboard", dashboardRouter);

app.all(/^\/api\/progress(?:\/.*)?$/, (_req, res) => {
  res.status(410).json({ error: COPY.progressDisabled });
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
