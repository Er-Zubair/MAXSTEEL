import { productRepository } from "../repositories/product.repository.js";
import { AppError } from "../middleware/errorHandler.js";
import { formatProduct, parseSpecs } from "../utils/specs.js";
import type { z } from "zod";
import type { createProductSchema, updateProductSchema, productQuerySchema } from "../validators/product.validator.js";

type CreateInput = z.infer<typeof createProductSchema>;
type UpdateInput = z.infer<typeof updateProductSchema>;
type QueryInput = z.infer<typeof productQuerySchema>;

export const productService = {
  async list(query: QueryInput) {
    let products = await productRepository.findMany();

    if (query.category && query.category !== "All") {
      products = products.filter(
        (p) => p.category.toLowerCase() === query.category!.toLowerCase()
      );
    }

    if (query.search) {
      const q = query.search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          parseSpecs(p.specs).some((s) => s.toLowerCase().includes(q))
      );
    }

    if (query.inStock !== undefined) {
      products = products.filter((p) => p.inStock === (query.inStock === "true"));
    }

    if (query.featured !== undefined) {
      products = products.filter((p) => p.featured === (query.featured === "true"));
    }

    return products.map(formatProduct);
  },

  async getById(id: string) {
    const product = await productRepository.findById(id);
    if (!product) throw new AppError(404, "Product not found");
    return formatProduct(product);
  },

  async categories() {
    const rows = await productRepository.categories();
    return rows.map((r) => r.category);
  },

  async create(input: CreateInput) {
    const created = await productRepository.create({
      name: input.name,
      category: input.category,
      image: input.image || "",
      description: input.description,
      specs: input.specs,
      moq: input.moq,
      leadTimeWeeks: input.leadTimeWeeks,
      featured: input.featured,
      inStock: input.inStock,
    });
    return formatProduct(created);
  },

  async update(id: string, input: UpdateInput) {
    await this.getById(id);
    const updated = await productRepository.update(id, {
      ...input,
      updatedAt: new Date(),
    });
    return formatProduct(updated);
  },

  async delete(id: string) {
    await this.getById(id);
    await productRepository.delete(id);
  },

  async exportCsv() {
    const products = await productRepository.findMany();
    const headers = [
      "id", "name", "category", "description", "moq", "leadTimeWeeks",
      "inStock", "featured", "createdAt",
    ];
    const rows = products.map((p) =>
      headers
        .map((h) => `"${String((p as Record<string, unknown>)[h] ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );
    return [headers.join(","), ...rows].join("\n");
  },
};
