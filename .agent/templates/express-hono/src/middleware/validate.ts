// middleware/validate.ts — Zod validation middleware factory
// Usage: router.post("/", validate(MySchema), controller.create)
import type { Request, Response, NextFunction } from "express";
import { type ZodSchema, ZodError } from "zod";

export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      res.status(400).json({ ok: false, error: "Validation failed", details: errors });
      return;
    }
    req.body = result.data;  // replace with parsed + typed data
    next();
  };
}
