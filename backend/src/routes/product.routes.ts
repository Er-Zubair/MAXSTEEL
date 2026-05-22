import { Router } from "express";
import { productController } from "../controllers/product.controller.js";
import { validateBody, validateQuery } from "../middleware/validate.js";
import { createProductSchema, updateProductSchema, productQuerySchema } from "../validators/product.validator.js";
import { authenticate, requireRole } from "../middleware/auth.js";

export const productRouter = Router();

productRouter.get("/", validateQuery(productQuerySchema), productController.list);
productRouter.get("/categories", productController.categories);
productRouter.get("/:id", productController.getById);

productRouter.post(
  "/",
  authenticate,
  requireRole("ADMIN", "EDITOR"),
  validateBody(createProductSchema),
  productController.create
);
productRouter.put(
  "/:id",
  authenticate,
  requireRole("ADMIN", "EDITOR"),
  validateBody(updateProductSchema),
  productController.update
);
productRouter.delete("/:id", authenticate, requireRole("ADMIN"), productController.delete);
