import { z } from "zod";

export const createQuoteSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email().max(255),
  phone: z.string().trim().min(7).max(30),
  company: z.string().trim().min(2).max(200),
  industry: z.string().trim().min(1).max(100),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.coerce.number().int().positive().max(100000),
      })
    )
    .min(1)
    .max(50),
  notes: z.string().trim().max(2000).optional(),
});

export const updateQuoteStatusSchema = z.object({
  status: z.enum(["pending", "sent", "accepted", "rejected"]),
});
