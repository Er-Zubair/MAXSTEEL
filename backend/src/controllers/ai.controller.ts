import type { Request, Response, NextFunction } from "express";
import { aiService } from "../services/ai.service.js";

export const aiController = {
  async recommend(req: Request, res: Response, next: NextFunction) {
    try {
      const recommendations = await aiService.recommend(req.body);
      res.json({ success: true, recommendations });
    } catch (err) {
      next(err);
    }
  },

  async chat(req: Request, res: Response, next: NextFunction) {
    try {
      const reply = await aiService.chat(req.body);
      res.json({ success: true, reply });
    } catch (err) {
      next(err);
    }
  },

  async generateDescription(req: Request, res: Response, next: NextFunction) {
    try {
      const description = await aiService.generateDescription(req.body);
      res.json({ success: true, description });
    } catch (err) {
      next(err);
    }
  },
};
