import type { Response } from "express";

export function sendSuccess<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data });
}

export function sendSuccessMessage(res: Response, message: string, extra?: Record<string, unknown>) {
  return res.json({ success: true, message, ...extra });
}

export function sendError(res: Response, error: string, status = 400, errors?: string[]) {
  return res.status(status).json({ success: false, error, ...(errors ? { errors } : {}) });
}
