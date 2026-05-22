import { Router } from "express";
import { adminController } from "../controllers/admin.controller.js";
import { productController } from "../controllers/product.controller.js";
import { inquiryController } from "../controllers/inquiry.controller.js";
import { authenticate, requireRole } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use(authenticate, requireRole("ADMIN", "EDITOR"));

adminRouter.get("/dashboard", adminController.dashboard);
adminRouter.get("/export/products", productController.exportCsv);
adminRouter.get("/export/inquiries", inquiryController.exportCsv);
