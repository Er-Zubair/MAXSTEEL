import { Router } from "express";
import { quoteController } from "../controllers/quote.controller.js";
import { validateBody } from "../middleware/validate.js";
import { createQuoteSchema, updateQuoteStatusSchema } from "../validators/quote.validator.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { publicFormRateLimiter } from "../middleware/rateLimiter.js";

export const quoteRouter = Router();

quoteRouter.post(
  "/",
  publicFormRateLimiter,
  validateBody(createQuoteSchema),
  quoteController.create
);

quoteRouter.get("/", authenticate, requireRole("ADMIN", "EDITOR"), quoteController.list);
quoteRouter.get("/:id", authenticate, requireRole("ADMIN", "EDITOR"), quoteController.getById);
quoteRouter.patch(
  "/:id/status",
  authenticate,
  requireRole("ADMIN", "EDITOR"),
  validateBody(updateQuoteStatusSchema),
  quoteController.updateStatus
);
quoteRouter.delete("/:id", authenticate, requireRole("ADMIN"), quoteController.delete);
