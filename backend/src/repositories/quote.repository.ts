import { prisma } from "../config/database.js";
import type { Prisma, QuoteStatus } from "@prisma/client";

export const quoteRepository = {
  findMany(where?: Prisma.QuoteWhereInput) {
    return prisma.quote.findMany({
      where,
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
  },

  findById(id: string) {
    return prisma.quote.findUnique({
      where: { id },
      include: { items: true },
    });
  },

  create(data: Prisma.QuoteCreateInput) {
    return prisma.quote.create({
      data,
      include: { items: true },
    });
  },

  updateStatus(id: string, status: QuoteStatus) {
    return prisma.quote.update({
      where: { id },
      data: { status },
      include: { items: true },
    });
  },

  delete(id: string) {
    return prisma.quote.delete({ where: { id } });
  },

  count(where?: Prisma.QuoteWhereInput) {
    return prisma.quote.count({ where });
  },

  recent(limit = 5) {
    return prisma.quote.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { items: true },
    });
  },
};
