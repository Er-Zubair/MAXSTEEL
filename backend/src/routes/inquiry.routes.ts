import { Router } from "express";
import { inquiryController } from "../controllers/inquiry.controller.js";
import { validateBody } from "../middleware/validate.js";
import { createInquirySchema, updateInquiryStatusSchema } from "../validators/inquiry.validator.js";
import { authenticate, requireRole } from "../middleware/auth.js";
import { publicFormRateLimiter } from "../middleware/rateLimiter.js";

export const inquiryRouter = Router();

inquiryRouter.post(
  "/",
  publicFormRateLimiter,
  validateBody(createInquirySchema),
  inquiryController.create
);

inquiryRouter.get("/", authenticate, requireRole("ADMIN", "EDITOR"), inquiryController.list);
inquiryRouter.get("/:id", authenticate, requireRole("ADMIN", "EDITOR"), inquiryController.getById);
inquiryRouter.patch(
  "/:id/status",
  authenticate,
  requireRole("ADMIN", "EDITOR"),
  validateBody(updateInquiryStatusSchema),
  inquiryController.updateStatus
);
inquiryRouter.delete("/:id", authenticate, requireRole("ADMIN"), inquiryController.delete);
