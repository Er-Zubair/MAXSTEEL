import type { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service.js";
import type { AuthRequest } from "../middleware/auth.js";

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await authService.register(req.body.email, req.body.password, req.body.role);
      res.status(201).json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.login(req.body.email, req.body.password, res);
      res.json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await authService.refresh(req.cookies?.refresh_token, res);
      res.json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      await authService.logout(req.cookies?.refresh_token, res);
      res.json({ success: true, message: "Logged out" });
    } catch (err) {
      next(err);
    }
  },

  async me(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await authService.me(req.user!.sub);
      res.json({ success: true, data: user });
    } catch (err) {
      next(err);
    }
  },
};
