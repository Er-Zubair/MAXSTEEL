import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { logger } from "../utils/logger.js";
import { isProduction } from "../config/index.js";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: string[]
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
      ...(err.errors ? { errors: err.errors } : {}),
    });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      errors: err.errors.map((e) => `${e.path.join(".")}: ${e.message}`),
    });
  }

  if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
    return res.status(401).json({ success: false, error: "Invalid or expired token" });
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    logger.error("Database unavailable", { message: err.message });
    return res.status(503).json({ success: false, error: "Service temporarily unavailable" });
  }

  logger.error("Unhandled error", { message: err.message, stack: err.stack });

  return res.status(500).json({
    success: false,
    error: isProduction ? "Internal server error" : err.message || "Internal server error",
  });
}

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({ success: false, error: "Route not found" });
}
