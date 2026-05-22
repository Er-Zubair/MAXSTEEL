import type { Request, Response, NextFunction } from "express";
import { quoteService } from "../services/quote.service.js";

export const quoteController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { quote, estimatedTotal } = await quoteService.create(req.body);
      res.status(201).json({
        success: true,
        message: "Quote request submitted. We'll send a detailed proposal within 48 hours.",
        id: quote.id,
        estimatedTotal,
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await quoteService.list(req.query.status as string | undefined);
      res.json({ success: true, count: data.length, data });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await quoteService.getById(req.params.id);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await quoteService.updateStatus(req.params.id, req.body);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await quoteService.delete(req.params.id);
      res.json({ success: true, message: "Quote deleted" });
    } catch (err) {
      next(err);
    }
  },
};
