import type { Request, Response, NextFunction } from "express";
import { productService } from "../services/product.service.js";

export const productController = {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await productService.list(req.query as never);
      res.json({ success: true, count: data.length, data });
    } catch (err) {
      next(err);
    }
  },

  async categories(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await productService.categories();
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await productService.getById(req.params.id);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await productService.create(req.body);
      res.status(201).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await productService.update(req.params.id, req.body);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await productService.delete(req.params.id);
      res.json({ success: true, message: "Product deleted" });
    } catch (err) {
      next(err);
    }
  },

  async exportCsv(_req: Request, res: Response, next: NextFunction) {
    try {
      const csv = await productService.exportCsv();
      res.setHeader("Content-Type", "text/csv");
      res.setHeader("Content-Disposition", "attachment; filename=maxsteel-products.csv");
      res.send(csv);
    } catch (err) {
      next(err);
    }
  },
};
