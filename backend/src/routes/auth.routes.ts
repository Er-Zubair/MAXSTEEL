import { Router, type Request, type Response, type NextFunction } from "express";
import { authController } from "../controllers/auth.controller.js";
import { validateBody } from "../middleware/validate.js";
import { loginSchema, registerSchema } from "../validators/auth.validator.js";
import { authRateLimiter } from "../middleware/rateLimiter.js";
import { authenticate } from "../middleware/auth.js";
import { isProduction } from "../config/index.js";
import { AppError } from "../middleware/errorHandler.js";

export const authRouter = Router();

function devOnlyRegister(_req: Request, _res: Response, next: NextFunction) {
  if (isProduction) return next(new AppError(403, "Registration is disabled in production"));
  next();
}

authRouter.post(
  "/register",
  devOnlyRegister,
  authRateLimiter,
  validateBody(registerSchema),
  authController.register
);
authRouter.post("/login", authRateLimiter, validateBody(loginSchema), authController.login);
authRouter.post("/refresh", authController.refresh);
authRouter.post("/logout", authController.logout);
authRouter.get("/me", authenticate, authController.me);
