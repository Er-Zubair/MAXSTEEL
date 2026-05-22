import { GoogleGenAI } from "@google/genai";
import { config } from "../config/index.js";
import { productRepository } from "../repositories/product.repository.js";
import { AppError } from "../middleware/errorHandler.js";
import { parseSpecs } from "../utils/specs.js";
import type { z } from "zod";
import type { recommendSchema, chatSchema, generateDescriptionSchema } from "../validators/ai.validator.js";

type RecommendInput = z.infer<typeof recommendSchema>;
type ChatInput = z.infer<typeof chatSchema>;
type GenerateInput = z.infer<typeof generateDescriptionSchema>;

const AI_TIMEOUT_MS = 30_000;
const MAX_PROMPT_LENGTH = 8000;

function getAI() {
  const key = config.GEMINI_API_KEY;
  if (!key) throw new AppError(503, "AI service is not configured");
  return new GoogleGenAI({ apiKey: key });
}

function sanitizeForPrompt(text: string, maxLen = 2000): string {
  return text
    .slice(0, maxLen)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
    .trim();
}

function parseJsonArray(text: string): unknown[] {
  const cleaned = text.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed)) throw new Error("Expected JSON array");
  return parsed.slice(0, 3);
}

async function withTimeout<T>(promise: Promise<T>, ms = AI_TIMEOUT_MS): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await promise;
  } catch (err) {
    if ((err as Error).name === "AbortError") {
      throw new AppError(504, "AI request timed out");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export const aiService = {
  async recommend(input: RecommendInput) {
    const ai = getAI();
    const products = await productRepository.findMany();
    const catalog = products.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      description: p.description.slice(0, 300),
      specs: parseSpecs(p.specs).slice(0, 5),
    }));

    const industry = sanitizeForPrompt(input.industry, 100);
    const requirements = sanitizeForPrompt(input.requirements, 2000);

    const prompt = [
      "You are a MaxSteel industrial furniture product expert.",
      "Respond ONLY with a valid JSON array. No markdown, no explanation.",
      `Client industry: ${industry}`,
      `Requirements: ${requirements}`,
      `Catalog: ${JSON.stringify(catalog).slice(0, MAX_PROMPT_LENGTH)}`,
      'Format: [{"productId":"...","productName":"...","matchScore":95,"reason":"...","suggestedQuantity":50}]',
      "Return at most 3 items from the catalog only.",
    ].join("\n");

    const response = await withTimeout(
      ai.models.generateContent({ model: "gemini-2.0-flash", contents: prompt })
    );

    const text = response.text?.trim() || "[]";
    try {
      return parseJsonArray(text);
    } catch {
      throw new AppError(502, "AI returned invalid response format");
    }
  },

  async chat(input: ChatInput) {
    const ai = getAI();
    const products = await productRepository.findMany();
    const catalog = products.map((p) => ({ id: p.id, name: p.name, category: p.category }));

    const message = sanitizeForPrompt(input.message, 2000);
    const systemContext = sanitizeForPrompt(
      `You are MaxBot, MaxSteel's sales assistant. Answer only about steel furniture and MaxSteel. Catalog: ${JSON.stringify(catalog)}`,
      4000
    );

    const contents = [
      { role: "user" as const, parts: [{ text: systemContext }] },
      { role: "model" as const, parts: [{ text: "Understood. I'm MaxBot, ready to assist." }] },
      ...input.history.slice(-10).map((h) => ({
        role: (h.role === "assistant" ? "model" : "user") as "user" | "model",
        parts: [{ text: sanitizeForPrompt(h.content, 1500) }],
      })),
      { role: "user" as const, parts: [{ text: message }] },
    ];

    const response = await withTimeout(
      ai.models.generateContent({ model: "gemini-2.0-flash", contents })
    );

    return response.text?.trim() ?? "";
  },

  async generateDescription(input: GenerateInput) {
    const ai = getAI();
    const name = sanitizeForPrompt(input.name, 200);
    const category = sanitizeForPrompt(input.category, 100);
    const specs = input.specs.map((s) => sanitizeForPrompt(s, 200)).join(", ");

    const prompt = [
      "Write a professional 2-sentence product description for industrial steel furniture.",
      `Name: ${name}`,
      `Category: ${category}`,
      `Specs: ${specs}`,
      "Return only the description text, no quotes or labels.",
    ].join("\n");

    const response = await withTimeout(
      ai.models.generateContent({ model: "gemini-2.0-flash", contents: prompt })
    );

    return response.text?.trim() ?? "";
  },
};
