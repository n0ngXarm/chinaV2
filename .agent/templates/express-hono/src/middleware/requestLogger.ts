// middleware/requestLogger.ts — structured request logging
import type { Request, Response, NextFunction } from "express";

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on("finish", () => {
    console.log(
      JSON.stringify({
        method:   req.method,
        path:     req.path,
        status:   res.statusCode,
        ms:       Date.now() - start,
        ip:       req.ip,
      })
    );
  });
  next();
}
