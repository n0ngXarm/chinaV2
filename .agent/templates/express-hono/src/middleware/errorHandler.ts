// middleware/errorHandler.ts — global error handler; register LAST: app.use(errorHandler)
import type { Request, Response, NextFunction } from "express";
import { config } from "../lib/config";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      ok: false,
      error: err.message,
      code:  err.code,
    });
    return;
  }

  // Unexpected error — never expose stack trace in production
  if (config.env !== "production") {
    console.error(err);
  }
  res.status(500).json({ ok: false, error: "Internal server error" });
}
