import type { Request, Response, NextFunction } from "express";
import { inquiryService } from "../services/inquiry.service.js";

export const inquiryController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const inquiry = await inquiryService.create(req.body);
      res.status(201).json({
        success: true,
        message: "Inquiry received. Our team will contact you within 24 hours.",
        id: inquiry.id,
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await inquiryService.list(req.query.status as string | undefined);
      res.json({ success: true, count: data.length, data });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await inquiryService.getById(req.params.id);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await inquiryService.updateStatus(req.params.id, req.body);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await inquiryService.delete(req.params.id);
      res.json({ success: true, message: "Inquiry deleted" });
    } catch (err) {
      next(err);
    }
  },

  async exportCsv(_req: Request, res: Response, next: NextFunction) {
    try {
      const csv = await inquiryService.exportCsv();
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", "attachment; filename=maxsteel-inquiries.csv");
      res.send(csv);
    } catch (err) {
      next(err);
    }
  },
};
