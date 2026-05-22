import type { Request, Response, NextFunction } from "express";
import { dashboardService } from "../services/dashboard.service.js";

export const adminController = {
  async dashboard(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await dashboardService.getStats();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },
};
