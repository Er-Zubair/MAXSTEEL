import { prisma } from "../config/database.js";
import type { InquiryStatus, Prisma } from "@prisma/client";

export const inquiryRepository = {
  findMany(where?: Prisma.InquiryWhereInput) {
    return prisma.inquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  },

  findById(id: string) {
    return prisma.inquiry.findUnique({ where: { id } });
  },

  create(data: Prisma.InquiryCreateInput) {
    return prisma.inquiry.create({ data });
  },

  updateStatus(id: string, status: InquiryStatus) {
    return prisma.inquiry.update({ where: { id }, data: { status } });
  },

  delete(id: string) {
    return prisma.inquiry.delete({ where: { id } });
  },

  count(where?: Prisma.InquiryWhereInput) {
    return prisma.inquiry.count({ where });
  },

  recent(limit = 5) {
    return prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  },
};
