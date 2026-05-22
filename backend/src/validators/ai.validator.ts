import { z } from "zod";

export const recommendSchema = z.object({
  industry: z.string().trim().min(1).max(100),
  requirements: z.string().trim().min(5).max(2000),
});

export const chatSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(4000),
      })
    )
    .max(20)
    .default([]),
});

export const generateDescriptionSchema = z.object({
  name: z.string().trim().min(2).max(200),
  category: z.string().trim().min(1).max(100),
  specs: z.array(z.string().max(200)).max(20).default([]),
});
