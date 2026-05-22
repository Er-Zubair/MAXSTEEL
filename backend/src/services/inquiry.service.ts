import { inquiryRepository } from "../repositories/inquiry.repository.js";
import { AppError } from "../middleware/errorHandler.js";
import type { z } from "zod";
import type { createInquirySchema, updateInquiryStatusSchema } from "../validators/inquiry.validator.js";
import type { InquiryStatus } from "@prisma/client";
import { logger } from "../utils/logger.js";

type CreateInput = z.infer<typeof createInquirySchema>;
type StatusInput = z.infer<typeof updateInquiryStatusSchema>;

const statusMap: Record<string, InquiryStatus> = {
  new: "new",
  "in-progress": "in_progress",
  in_progress: "in_progress",
  resolved: "resolved",
};

export const inquiryService = {
  toClientStatus(status: InquiryStatus): string {
    return status === "in_progress" ? "in-progress" : status;
  },

  async create(input: CreateInput) {
    const inquiry = await inquiryRepository.create({
      name: input.name,
      email: input.email.toLowerCase(),
      phone: input.phone,
      company: input.company,
      industry: input.industry,
      message: input.message,
      productId: input.productId,
      status: "new",
    });
    logger.info("New inquiry received", { id: inquiry.id, email: inquiry.email });
    return inquiry;
  },

  async list(status?: string) {
    const where =
      status && statusMap[status]
        ? { status: statusMap[status] }
        : undefined;
    const items = await inquiryRepository.findMany(where);
    return items.map((i) => ({ ...i, status: this.toClientStatus(i.status) }));
  },

  async getById(id: string) {
    const inquiry = await inquiryRepository.findById(id);
    if (!inquiry) throw new AppError(404, "Inquiry not found");
    return { ...inquiry, status: this.toClientStatus(inquiry.status) };
  },

  async updateStatus(id: string, input: StatusInput) {
    const status = statusMap[input.status];
    if (!status) throw new AppError(400, "Invalid status");
    await inquiryRepository.updateStatus(id, status);
    return this.getById(id);
  },

  async delete(id: string) {
    await this.getById(id);
    await inquiryRepository.delete(id);
  },

  async exportCsv() {
    const inquiries = await inquiryRepository.findMany();
    const headers = ["id", "name", "email", "phone", "company", "industry", "status", "message", "createdAt"];
    const rows = inquiries.map((i) =>
      headers
        .map((h) => {
          const val = h === "status" ? this.toClientStatus(i.status) : (i as Record<string, unknown>)[h];
          return `"${String(val ?? "").replace(/"/g, '""')}"`;
        })
        .join(",")
    );
    return [headers.join(","), ...rows].join("\n");
  },
};
