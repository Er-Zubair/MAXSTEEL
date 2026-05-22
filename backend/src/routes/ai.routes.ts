import { Router } from "express";
import { aiController } from "../controllers/ai.controller.js";
import { validateBody } from "../middleware/validate.js";
import { recommendSchema, chatSchema, generateDescriptionSchema } from "../validators/ai.validator.js";
import { aiRateLimiter } from "../middleware/rateLimiter.js";
import { authenticate, requireRole } from "../middleware/auth.js";

export const aiRouter = Router();

aiRouter.use(aiRateLimiter);

aiRouter.post("/recommend", validateBody(recommendSchema), aiController.recommend);
aiRouter.post("/chat", validateBody(chatSchema), aiController.chat);
aiRouter.post(
  "/generate-description",
  authenticate,
  requireRole("ADMIN", "EDITOR"),
  validateBody(generateDescriptionSchema),
  aiController.generateDescription
);
