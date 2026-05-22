import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(200),
  category: z.string().trim().min(1).max(100),
  image: z.string().url().optional().or(z.literal("")),
  description: z.string().trim().min(10).max(5000),
  specs: z.array(z.string().trim().max(200)).max(20).default([]),
  moq: z.coerce.number().int().positive().max(100000).default(1),
  leadTimeWeeks: z.coerce.number().int().positive().max(52).default(4),
  featured: z.boolean().default(false),
  inStock: z.boolean().default(true),
});

export const updateProductSchema = createProductSchema.partial();

export const productQuerySchema = z.object({
  category: z.string().optional(),
  search: z.string().max(200).optional(),
  inStock: z.enum(["true", "false"]).optional(),
  featured: z.enum(["true", "false"]).optional(),
});
