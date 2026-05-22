import { z } from "zod";

export const createInquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email().max(255),
  phone: z.string().trim().max(30).optional(),
  company: z.string().trim().max(200).optional(),
  industry: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10).max(5000),
  productId: z.string().max(50).optional(),
});

export const updateInquiryStatusSchema = z.object({
  status: z.enum(["new", "in-progress", "in_progress", "resolved"]),
});
