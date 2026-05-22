import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { productRouter } from "./product.routes.js";
import { inquiryRouter } from "./inquiry.routes.js";
import { quoteRouter } from "./quote.routes.js";
import { adminRouter } from "./admin.routes.js";
import { aiRouter } from "./ai.routes.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/products", productRouter);
apiRouter.use("/inquiries", inquiryRouter);
apiRouter.use("/quotes", quoteRouter);
apiRouter.use("/admin", adminRouter);
apiRouter.use("/ai", aiRouter);
