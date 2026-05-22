import { quoteRepository } from "../repositories/quote.repository.js";
import { productRepository } from "../repositories/product.repository.js";
import { AppError } from "../middleware/errorHandler.js";
import type { z } from "zod";
import type { createQuoteSchema, updateQuoteStatusSchema } from "../validators/quote.validator.js";
import type { QuoteStatus } from "@prisma/client";
import { logger } from "../utils/logger.js";

type CreateInput = z.infer<typeof createQuoteSchema>;
type StatusInput = z.infer<typeof updateQuoteStatusSchema>;

const BASE_PRICE = 15000;

export const quoteService = {
  async create(input: CreateInput) {
    const total = input.items.reduce((sum, item) => sum + item.quantity * BASE_PRICE, 0);
    const formatted = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(total);

    const quote = await quoteRepository.create({
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      company: input.company,
      industry: input.industry,
      totalEstimate: formatted,
      status: "pending",
      notes: input.notes,
      items: {
        create: input.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      },
    });

    logger.info("New quote request", { id: quote.id, company: quote.company, total: formatted });
    return { quote, estimatedTotal: formatted };
  },

  async list(status?: string) {
    const where = status ? { status: status as QuoteStatus } : undefined;
    const quotes = await quoteRepository.findMany(where);
    const products = await productRepository.findMany();
    const productMap = new Map(products.map((p) => [p.id, p]));

    return quotes.map((q) => ({
      ...q,
      items: q.items.map((item) => ({
        ...item,
        product: productMap.get(item.productId) ?? null,
      })),
    }));
  },

  async getById(id: string) {
    const quote = await quoteRepository.findById(id);
    if (!quote) throw new AppError(404, "Quote not found");
    return quote;
  },

  async updateStatus(id: string, input: StatusInput) {
    await this.getById(id);
    return quoteRepository.updateStatus(id, input.status);
  },

  async delete(id: string) {
    await this.getById(id);
    await quoteRepository.delete(id);
  },
};
